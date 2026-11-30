const express = require("express");
const rateLimit = require("express-rate-limit");
const isAuthenticated = require("../middlewares/isAuth");
const { parse } = require("../controllers/aiCtrl");

const aiRouter = express.Router();

const aiLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  message: { message: "Too many AI requests. Wait a minute." },
});

aiRouter.post("/parse", isAuthenticated, aiLimiter, parse);

module.exports = aiRouter;