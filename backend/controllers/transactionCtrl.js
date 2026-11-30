const asyncHandler = require("express-async-handler");
const Category = require("../model/Category");
const Transaction = require("../model/Transaction");

const transactionController = {
  // add
  create: asyncHandler(async (req, res) => {
    const { type, category, amount, date, description } = req.body;

    if (!type || !amount || !date || !category) {
      res.status(400);
      throw new Error("Type, category, amount and date are required");
    }
    if (!["income", "expense"].includes(type)) {
      res.status(400);
      throw new Error("Invalid transaction type");
    }
    if (!(Number(amount) > 0)) {
      res.status(400);
      throw new Error("Amount must be greater than 0");
    }

    // normalize + auto-create the category if it doesn't exist yet
    const name = category.trim().toLowerCase();
    await Category.updateOne(
      { user: req.user, name, type },
      { $setOnInsert: { user: req.user, name, type } },
      { upsert: true }
    );

    const transaction = await Transaction.create({
      user: req.user,
      type,
      category: name,
      amount: Number(amount),
      date,
      description: description?.trim(),
    });

    res.status(201).json(transaction);
  }),

  // lists
  getFilteredTransactions: asyncHandler(async (req, res) => {
    const { startDate, endDate, type, category } = req.query;
    let filters = { user: req.user };

    if (startDate) {
      filters.date = { ...filters.date, $gte: new Date(`${startDate}T00:00:00.000Z`) };
    }
    if (endDate) {
      filters.date = { ...filters.date, $lte: new Date(`${endDate}T23:59:59.999Z`) };
    }

    if (type) {
      filters.type = type;
    }

    if (category && category !== "All") {
      filters.category = category.trim().toLowerCase();
    }

    const transactions = await Transaction.find(filters).sort({ date: -1 });
    res.json(transactions);
  }),

  // update
  update: asyncHandler(async (req, res) => {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      res.status(404);
      throw new Error("Transaction not found");
    }

    if (transaction.user.toString() !== req.user.toString()) {
      res.status(403);
      throw new Error("You are not authorized to update this transaction");
    }

    const { type, category, amount, date, description } = req.body;

    if (type !== undefined) {
      if (!["income", "expense"].includes(type)) {
        res.status(400);
        throw new Error("Invalid transaction type");
      }
      transaction.type = type;
    }
    if (amount !== undefined) {
      if (!(Number(amount) > 0)) {
        res.status(400);
        throw new Error("Amount must be greater than 0");
      }
      transaction.amount = Number(amount);
    }
    if (category !== undefined) transaction.category = category.trim().toLowerCase();
    if (date !== undefined) transaction.date = date;
    if (description !== undefined) transaction.description = description;

    const updatedTransaction = await transaction.save();
    res.json(updatedTransaction);
  }),

  // delete
  delete: asyncHandler(async (req, res) => {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      res.status(404);
      throw new Error("Transaction not found");
    }

    if (transaction.user.toString() !== req.user.toString()) {
      res.status(403);
      throw new Error("You are not authorized to delete this transaction");
    }

    await Transaction.findByIdAndDelete(req.params.id);
    res.json({ message: "Transaction removed" });
  }),
};

module.exports = transactionController;