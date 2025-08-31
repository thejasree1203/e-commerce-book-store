import axios from "axios";

const API_URL = "http://127.0.0.1:8000";

export const getAllBooks = async () => {
  const res = await axios.get(`${API_URL}/books`);
  return res.data.books;
};

export const getBooksByCategory = async (category) => {
  const res = await axios.get(`${API_URL}/books/${category}`);
  return res.data.books;
};

export const addBookToCart = async (userId, book) => {
  const res = await axios.post(`${API_URL}/cart/add`, {
    user_id: userId,
    ...book,
  });
  return res.data;
};

export const getUserCart = async (userId) => {
  const res = await axios.get(`${API_URL}/cart/${userId}`);
  return res.data.cart;
};

