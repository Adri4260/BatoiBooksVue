import { defineStore } from "pinia";
import { ref, computed } from "vue";
import api from "@/services/api";
import { useMessageStore } from "./messages";

export const useBookStore = defineStore("books", () => {
  const books = ref([]);
  const cart = ref([]);
  const messageStore = useMessageStore();

  const totalBooks = computed(() => books.value.length);

  const totalPrice = computed(() => {
    return books.value
      .reduce((sum, book) => sum + Number(book.price), 0)
      .toFixed(2);
  });

  async function fetchBooks() {
    try {
      const response = await api.getBooks();

      books.value = response.data;
    } catch (error) {
      messageStore.addMessage(
        "Error al cargar libros: " + error.message,
        "error"
      );
    }
  }

  async function addBook(book) {
    try {
      const bookPayload = { ...book, userId: 2 };
      const response = await api.addBook(bookPayload);
      books.value.push(response.data);
      messageStore.addMessage("Libro añadido correctamente", "success");
    } catch (error) {
      messageStore.addMessage(
        "Error al añadir libro: " + error.message,
        "error"
      );
    }
  }

  async function removeBook(id) {
    try {
      await api.deleteBook(id);
      books.value = books.value.filter((b) => b.id !== id);
      messageStore.addMessage("Libro eliminado correctamente", "success");
    } catch (error) {
      messageStore.addMessage(
        "Error al borrar libro: " + error.message,
        "error"
      );
    }
  }

  return {
    books,
    cart,
    totalBooks,
    totalPrice,
    fetchBooks,
    addBook,
    removeBook,
  };
});
