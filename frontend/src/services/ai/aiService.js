import api from "../api";

export const parseTransactionAPI = async (text) =>
  (
    await api.post("/ai/parse", {
      text,
      today: new Date().toLocaleDateString("en-CA"),
    })
  ).data;