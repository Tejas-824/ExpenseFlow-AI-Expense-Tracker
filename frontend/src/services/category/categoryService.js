import api from "../api";

export const addCategoryAPI = async ({ name, type }) =>
  (await api.post("/categories/create", { name, type })).data;

export const updateCategoryAPI = async ({ name, type, id }) =>
  (await api.put(`/categories/update/${id}`, { name, type })).data;

export const deleteCategoryAPI = async (id) =>
  (await api.delete(`/categories/delete/${id}`)).data;

export const listCategoriesAPI = async () =>
  (await api.get("/categories/lists")).data;