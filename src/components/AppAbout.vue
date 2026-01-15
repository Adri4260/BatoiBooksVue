<template>
  <div class="about-container">
    <div class="card about-card">
      <h2>Acerca de BatoiBooks</h2>
      <p>
        BatoiBooks es una aplicación didáctica para la gestión de un inventario de libros.
        Esta versión ha sido desarrollada utilizando el ecosistema de <strong>Vue 3</strong>.
      </p>

      <h3>Tecnologías utilizadas:</h3>
      <ul class="tech-list">
        <li><strong>Vue 3:</strong> Framework progresivo de JavaScript.</li>
        <li><strong>Vite:</strong> Entorno de desarrollo rápido.</li>
        <li><strong>Pinia:</strong> Gestión de estado (Store pattern).</li>
        <li><strong>Vue Router:</strong> Enrutamiento para SPA (Single Page Application).</li>
        <li><strong>Axios:</strong> Cliente HTTP para consumir la API.</li>
        <li><strong>JSON Server:</strong> API REST simulada.</li>
      </ul>

      <p class="credits">
        Desarrollado para la asignatura de Desarrollo Web en Entorno Cliente (DWEC).
        <br>
        &copy; 2025 BatoiBooks Team
      </p>
    </div>
  </div>
</template>

<script setup>
// Este componente es estático, no necesita lógica por ahora
</script>

<style scoped>
.about-container {
  display: flex;
  justify-content: center;
  padding: 20px;
}

/* Reutilizamos el estilo de 'card' pero lo adaptamos para que sea más ancho */
.about-card {
  background-color: #fff; /* O el color crema/rosa de tus estilos si prefieres */
  border: 1px solid #ddd;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  padding: 30px;
  max-width: 600px;
  text-align: center;
}

h2 {
  color: #2c3e50;
  margin-bottom: 15px;
}

h3 {
  color: #42b983; /* Verde Vue */
  margin-top: 20px;
  margin-bottom: 10px;
}

p {
  line-height: 1.6;
  color: #555;
}

.tech-list {
  list-style: none;
  padding: 0;
  text-align: left;
  display: inline-block; /* Para centrar la lista pero alinear texto a la izquierda */
}

.tech-list li {
  margin-bottom: 8px;
  font-size: 0.95rem;
}

.tech-list li::before {
  margin-right: 8px;
}

.credits {
  margin-top: 30px;
  font-size: 0.8rem;
  color: #999;
  border-top: 1px solid #eee;
  padding-top: 10px;
}
</style>