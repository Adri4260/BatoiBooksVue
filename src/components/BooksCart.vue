<template>
  <div>
    <h2>Carrito de la compra</h2>

    <div v-if="bookStore.cart.length > 0">
      <div id="cart-list">
        <BookItem v-for="item in bookStore.cart" :key="item.id" :book="item">

          <template #actions>
            <button class="btn-delete" @click="bookStore.removeFromCart(item.id)" title="Eliminar del carrito">
              <span class="material-icons">remove_shopping_cart</span>
            </button>
          </template>

        </BookItem>
      </div>

      <div class="cart-summary">
        <p><strong>Total libros:</strong> {{ bookStore.cartTotalItems }}</p>
        <p><strong>Importe Total:</strong> {{ bookStore.cartTotalPrice }} €</p>

        <div class="cart-actions">
          <button class="btn-empty" @click="handleClearCart">Vaciar Carrito</button>
          <button class="btn-checkout" @click="handleCheckout">Realizar Compra</button>
        </div>
      </div>
    </div>

    <div v-else class="empty-msg">
      <p>Tu carrito está vacío</p>
      <router-link to="/">Volver a la tienda</router-link>
    </div>
  </div>
</template>

<script setup>
import { useBookStore } from '@/stores/books';
import BookItem from './BookItem.vue';

const bookStore = useBookStore();

function handleClearCart() {
  if (confirm("¿Estás seguro de que quieres vaciar todo el carrito?")) {
    bookStore.clearCart();
  }
}

async function handleCheckout() {
  await bookStore.checkout();
}
</script>

<style scoped>
#cart-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
  padding: 20px 40px;
  justify-items: center;
}

.cart-summary {
  margin: 30px auto;
  max-width: 600px;
  background-color: #e3f2fd;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.cart-actions {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 20px;
}

button {
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-weight: bold;
  color: white;
}

.btn-empty {
  background-color: #c62828;
}

.btn-empty:hover {
  background-color: #b71c1c;
}

.btn-checkout {
  background-color: #2e7d32;
}

.btn-checkout:hover {
  background-color: #1b5e20;
}

.empty-msg {
  margin-top: 50px;
  font-size: 1.2rem;
}
</style>