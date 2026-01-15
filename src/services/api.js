import axios from "axios";

// Instancia de Axios con la URL base desde la variable de entorno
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
  addBook(book) {
    return apiClient.post("/books", book);
  },
  deleteBook(id) {
    return apiClient.delete(`/books/${id}`);
  },
  // Métodos placeholder para el futuro
  getModules() {
    return apiClient.get("/modules");
  },
  getUsers() {
    return apiClient.get("/users");
  },
};
