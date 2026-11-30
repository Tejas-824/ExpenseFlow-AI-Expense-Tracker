import api from "../api";

export const addTransactionAPI = async (data) =>
  (await api.post("/transactions/create", data)).data;

export const listTransactionsAPI = async (filters = {}) => {
  const params = Object.fromEntries(
    Object.entries(filters).filter(([, v]) => v !== "" && v != null)
  );
  return (await api.get("/transactions/lists", { params })).data;
};

export const updateTransactionAPI = async ({ id, ...data }) =>
  (await api.put(`/transactions/update/${id}`, data)).data;

export const deleteTransactionAPI = async (id) =>
  (await api.delete(`/transactions/delete/${id}`)).data;