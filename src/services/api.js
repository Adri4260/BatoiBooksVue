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

  processCheckout(cart) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Calculamos total
        const total = cart.reduce((sum, item) => sum + Number(item.price), 0);
        const totalString = total.toFixed(2);

        // si el primer número es menor que 5, falla
        const firstDigit = parseInt(totalString.charAt(0));

        if (firstDigit < 5) {
          reject(
            new Error(
              `Transacción fallida. El importe ${totalString}€ no es suficiente`,
            ),
          );
        } else {
          resolve({ status: "success", message: "Compra realizada con éxito" });
        }
      }, 1000); // 1 segundo de espera
    });
  },
};
