<template>
  <div class="card">
    <img :src="book.photo ? '/' + book.photo : '/llibre.avif'" :alt="'Libro: ' + book.idModule">
    
    <div>
      <h3>{{ book.idModule }} ({{ book.id }})</h3>
      <h4>{{ book.publisher }}</h4>
      <p>{{ book.pages }} páginas</p>
      <p>Estado: {{ book.status }}</p>
      <p>{{ soldText }}</p>
      <p>{{ book.comments || "Sin comentarios" }}</p>
      <h4>{{ book.price }} €</h4>
    </div>
    
    <div class="actions">
      <button class="btn-cart"><span class="material-icons">add_shopping_cart</span></button>
      <button class="btn-edit"><span class="material-icons">edit</span></button>
      <button class="btn-delete" @click="handleDelete"><span class="material-icons">delete</span></button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  book: { type: Object, required: true }
});

const emit = defineEmits(['delete']);

const soldText = computed(() => {
  return props.book.soldDate 
    ? `Vendido el ${new Date(props.book.soldDate).toLocaleDateString()}` 
    : "En venta";
});

function handleDelete() {
  emit('delete', props.book);
}
</script>

<style scoped>
/* Estilos de la tarjeta */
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

/* --- ESTILOS DE LOS BOTONES --- */
.actions {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 15px;
}

.actions button {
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

/* Colores específicos para cada acción */
.btn-cart { color: #2e7d32; } /* Verde */
.btn-cart:hover { background-color: #e8f5e9; }

.btn-edit { color: #1976d2; } /* Azul */
.btn-edit:hover { background-color: #e3f2fd; }

.btn-delete { color: #c62828; } /* Rojo */
.btn-delete:hover { background-color: #ffebee; }

/* Ajuste para iconos de Google Material */
.material-icons {
  font-size: 24px;
}
</style>