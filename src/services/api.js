import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export default {
  getBooks() {
    return apiClient.get("/books");
  },
  getBook(id) {
    return apiClient.get(`/books/${id}`);
  },
  addBook(book) {
    return apiClient.post("/books", book);
  },
  updateBook(book) {
    return apiClient.put(`/books/${book.id}`, book);
  },
  deleteBook(id) {
    return apiClient.delete(`/books/${id}`);
  },
  getModules() {
    return apiClient.get("/modules");
  },
  getUsers() {
    return apiClient.get("/users");
  },
};
