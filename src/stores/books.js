import { defineStore } from "pinia";
import { ref, computed } from "vue";
import api from "@/services/api";
import { useMessageStore } from "./messages";

export const useBookStore = defineStore("books", () => {
  const books = ref([]);
  const modules = ref([]);

  const messageStore = useMessageStore();
  const cart = ref(JSON.parse(localStorage.getItem("cart")) || []);

  const totalBooks = computed(() => books.value.length);
  const totalPrice = computed(() =>
    books.value.reduce((sum, book) => sum + Number(book.price), 0).toFixed(2),
  );

  const cartTotalItems = computed(() => cart.value.length);
  const cartTotalPrice = computed(() =>
    cart.value.reduce((sum, item) => sum + Number(item.price), 0).toFixed(2),
  );

  const getModuleLabel = computed(() => {
    return (code) => {
      const mod = modules.value.find((m) => m.code === code);
      return mod ? mod.cliteral : code;
    };
  });

  async function fetchBooks() {
    try {
      const response = await api.getBooks();
      books.value = response.data;
    } catch (error) {
      messageStore.addMessage(
        "Error al cargar libros: " + error.message,
        "error",
      );
    }
  }

  async function fetchModules() {
    if (modules.value.length === 0) {
      try {
        const response = await api.getModules();
        modules.value = response.data;
      } catch (error) {
        messageStore.addMessage(
          "Error al cargar módulos: " + error.message,
          "error",
        );
      }
    }
  }

  async function updateBook(book) {
    try {
      const response = await api.updateBook(book);
      const index = books.value.findIndex((b) => b.id === book.id);
      if (index !== -1) {
        books.value[index] = response.data;
      }
      messageStore.addMessage("Libro actualizado correctamente", "success");
    } catch (error) {
      messageStore.addMessage("Error al actualizar: " + error.message, "error");
    }
  }

  function getBookById(id) {
    return books.value.find((b) => b.id == id);
  }

  async function addBook(book) {
    try {
      if (books.value.length === 0) {
        await fetchBooks();
      }
      const ids = books.value.map((b) => Number(b.id)).filter((n) => !isNaN(n));
      const maxId = ids.length > 0 ? Math.max(...ids) : 0;

      const nextId = maxId + 1;

      const bookPayload = {
        ...book,
        id: String(nextId),
        userId: 2,
      };

      const response = await api.addBook(bookPayload);
      books.value.push(response.data);
      messageStore.addMessage("Libro añadido correctamente", "success");
    } catch (error) {
      messageStore.addMessage(
        "Error al añadir libro: " + error.message,
        "error",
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
        "error",
      );
    }
  }

  function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart.value));
  }

  function addToCart(book) {
    if (!cart.value.find((item) => item.id === book.id)) {
      cart.value.push(book);
      saveCart();
      messageStore.addMessage("Libro añadido al carrito", "success");
    }
  }

  function removeFromCart(id) {
    cart.value = cart.value.filter((item) => item.id !== id);
    saveCart();
    messageStore.addMessage("Libro eliminado del carrito", "info");
  }

  function clearCart() {
    cart.value = [];
    saveCart();
  }

  function isBookInCart(id) {
    return cart.value.some((item) => item.id === id);
  }

  async function checkout() {
    try {
      await api.processCheckout(cart.value);
      clearCart();
      messageStore.addMessage(
        "¡Compra realizada con éxito! Gracias por confiar en BatoiBooks.",
        "success",
      );
    } catch (error) {
      messageStore.addMessage(error.message, "error");
    }
  }

  return {
    books,
    modules,
    cart,
    totalBooks,
    totalPrice,
    cartTotalItems,
    cartTotalPrice,
    getModuleLabel,
    fetchBooks,
    fetchModules,
    addBook,
    updateBook,
    removeBook,
    getBookById,
    addToCart,
    removeFromCart,
    clearCart,
    isBookInCart,
    checkout,
  };
});
