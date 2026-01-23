<template>
  <div>
    <h2>Lista de Libros</h2>
    <div id="list">
      <BookItem v-for="book in bookStore.books" :key="book.id" :book="book">

        <template #actions>
          <button class="btn-cart" @click="bookStore.addToCart(book)" :disabled="bookStore.isBookInCart(book.id)"
            title="Añadir al carrito">
            <span class="material-icons">add_shopping_cart</span>
          </button>

          <button class="btn-edit" @click="$router.push(`/edit-book/${book.id}`)">
            <span class="material-icons">edit</span>
          </button>

          <button class="btn-delete" @click="confirmDelete(book)">
            <span class="material-icons">delete</span>
          </button>
        </template>

      </BookItem>
    </div>

    <div class="summary">
      <p><strong>Total de libros listados:</strong> {{ bookStore.totalBooks }}</p>
      <p><strong>Importe total:</strong> {{ bookStore.totalPrice }} €</p>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useBookStore } from '@/stores/books';
import BookItem from './BookItem.vue';

const bookStore = useBookStore();

onMounted(() => {
  if (bookStore.books.length === 0) {
    bookStore.fetchBooks();
  }
});

function confirmDelete(book) {
  const message = `¿Seguro que quieres eliminar el libro?\nID: ${book.id}\nMódulo: ${book.idModule}`;
  if (confirm(message)) {
    bookStore.removeBook(book.id);
  }
}
</script>

<style scoped>
#list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
  padding: 30px 40px;
  justify-items: center;
}

.summary {
  margin-top: 20px;
  font-size: 1.2rem;
  background-color: #f0f0f0;
  padding: 10px;
  border-radius: 8px;
  display: inline-block;
}
</style>