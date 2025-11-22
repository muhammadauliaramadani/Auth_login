import api from "./api";

// Get semua items
const getItems = async () => {
  const response = await api.get("/items");
  return response.data;
};

// Get single item by ID
const getItemById = async (id) => {
  const response = await api.get(`/items/${id}`);
  return response.data;
};

// Create item baru
const createItem = async (itemData) => {
  const response = await api.post("/items", itemData);
  return response.data;
};

// Update item
const updateItem = async (id, itemData) => {
  const response = await api.put(`/items/${id}`, itemData);
  return response.data;
};

// Delete item
const deleteItem = async (id) => {
  const response = await api.delete(`/items/${id}`);
  return response.data;
};

const itemService = {
  getItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
};

export default itemService;
