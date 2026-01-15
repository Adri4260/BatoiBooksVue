<template>
  <nav>
    <ul>
      <li><router-link to="/">Ver Libros</router-link></li>
      <li><router-link to="/add-book">Añadir Libro</router-link></li>
      <li><router-link to="/about">Acerca de...</router-link></li>
      <li><router-link to="/cart">Carrito</router-link></li>
    </ul>
  </nav>
</template>

<style scoped>
/* Pega aquí los estilos de 'nav' de tu style.css original */
nav ul {
  list-style-type: disc;
  display: block;
  padding-left: 40px;
  margin: 20px auto;
  text-align: left;
  width: fit-content;
}
nav li { margin: 10px 0; }
nav a { text-decoration: none; color: #3a57e8; font-weight: 500; font-size: 1.1rem; }
nav a:hover { color: #1a2fa0; text-decoration: underline; }
</style>