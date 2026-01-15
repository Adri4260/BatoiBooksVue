<template>
  <div class="app-container">
    <img src="/logoBatoi.png" class="logo" alt="Batoi logo" />
    <header>BatoiBooks</header>
    
    <AppMenu />
    <AppMessages />
    
    <router-view />

    <footer>
      &copy; 2025 BatoiBooks Vue Edition
    </footer>
  </div>
</template>

<script setup>
import AppMenu from './components/AppMenu.vue';
import AppMessages from './components/AppMessages.vue';
</script>

<style>
/* Estilos globales traídos de tu style.css */
body {
  font-family: "Poppins", Arial, Helvetica, sans-serif;
  background-color: #fff;
  color: #222;
  text-align: center;
  margin: 20px;
}
.logo { width: 150px; margin-bottom: 20px; }
header { font-size: 3rem; font-weight: bold; color: #22333B; margin-bottom: 20px; }
</style>