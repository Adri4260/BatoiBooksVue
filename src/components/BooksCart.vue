<template>
  <div>
    <h2>Carrito de Libros</h2>
    <ul>
      <li v-for="item in cart" :key="item.id">
        {{ item.moduleCode }} - {{ item.price }}€
      </li>
    </ul>
    <p v-if="cart.length === 0">El carrito está vacío.</p>
  </div>
</template>

<script setup>
import { useBookStore } from '@/stores/books';
import { storeToRefs } from 'pinia';

const bookStore = useBookStore();
const { cart } = storeToRefs(bookStore);
</script>