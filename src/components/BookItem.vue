<template>
  <div class="card">
    <img :src="book.photo ? '/' + book.photo : '/llibre.avif'" :alt="'Libro: ' + book.idModule">
    <div>
      <h3>{{ moduleLabel }} ({{ book.id }})</h3>
      <h4>{{ book.publisher }}</h4>
      <p>{{ book.pages }} páginas</p>
      <p>Estado: {{ book.status }}</p>
      <p>{{ soldText }}</p>
      <p>{{ book.comments || "Sin comentarios" }}</p>
      <h4>{{ book.price }} €</h4>
    </div>

    <div class="actions">
      <slot name="actions"></slot>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useBookStore } from '@/stores/books';

const props = defineProps({
  book: { type: Object, required: true }
});

const bookStore = useBookStore();

const moduleLabel = computed(() => {
  return bookStore.getModuleLabel(props.book.idModule);
});

const soldText = computed(() => {
  return props.book.soldDate
    ? `Vendido el ${new Date(props.book.soldDate).toLocaleDateString()}`
    : "En venta";
});
</script>

<style scoped>
.card {
  background-color: #ffc9c9;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  padding: 20px;
  width: 220px;
  text-align: center;
  transition: transform 0.2s ease-in-out;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.card:hover {
  transform: translateY(-4px);
}

.card img {
  width: 100%;
  height: 120px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 10px;
}

.card h3 {
  font-size: 1.1rem;
  margin: 10px 0 5px;
}

.card h4 {
  font-size: 1rem;
  color: #444;
  margin: 5px 0;
}

.actions {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 15px;
}

:deep(button) {
  background: none;
  border: none;
  cursor: pointer;
  padding: 5px;
  border-radius: 50%;
  transition: background-color 0.3s, color 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

:deep(.btn-cart) {
  color: #2e7d32;
}

:deep(.btn-cart:hover) {
  background-color: #e8f5e9;
}

:deep(.btn-cart:disabled) {
  color: #aaa;
  cursor: not-allowed;
}

:deep(.btn-edit) {
  color: #1976d2;
}

:deep(.btn-edit:hover) {
  background-color: #e3f2fd;
}

:deep(.btn-delete) {
  color: #c62828;
}

:deep(.btn-delete:hover) {
  background-color: #ffebee;
}

:deep(.material-icons) {
  font-size: 24px;
}
</style>