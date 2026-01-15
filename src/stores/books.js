import { defineStore } from "pinia";
import { ref, computed } from "vue";
import api from "@/services/api";
import { useMessageStore } from "./messages";

export const useBookStore = defineStore("books", () => {
  const books = ref([]);
  const cart = ref([]); // Para el componente BooksCart (aunque sea básico por ahora)
  const messageStore = useMessageStore();

  // --- Getters (Computed) ---
  const totalBooks = computed(() => books.value.length);

  const totalPrice = computed(() => {
    return books.value
      .reduce((sum, book) => sum + Number(book.price), 0)
      .toFixed(2);
  });

  // --- Actions ---
  async function fetchBooks() {
    try {
      const response = await api.getBooks();

      // CAMBIO 1: Usamos la respuesta directa para ver si carga.
      // Si quieres filtrar por usuario 2, usa 'idUser' (tal cual está en tu JSON).
      // books.value = response.data.filter(b => b.idUser === 2);

      // De momento, mostramos TODOS para asegurar que funciona:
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
      // Asignar userId fijo por ahora (según tu código JS)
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
