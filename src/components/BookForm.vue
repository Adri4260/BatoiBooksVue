<template>
  <div id="form">
    <form @submit.prevent="submitForm">
      <legend>Añadir un nuevo libro:</legend>
      
      <div>
        <label>Código Módulo:</label>
        <input v-model="formData.idModule" type="text" required placeholder="Ej: 0612">
      </div>

      <div>
        <label>Editorial:</label>
        <input v-model="formData.publisher" type="text" required>
      </div>

      <div>
        <label>Precio:</label>
        <input v-model.number="formData.price" type="number" step="0.01" required>
      </div>

      <div>
        <label>Páginas:</label>
        <input v-model.number="formData.pages" type="number" required>
      </div>

      <div>
        <label>Estado:</label><br>
        <input type="radio" v-model="formData.status" value="new" required> Nuevo<br>
        <input type="radio" v-model="formData.status" value="good"> Bueno<br>
        <input type="radio" v-model="formData.status" value="bad"> Malo<br>
      </div>

      <div>
        <label>Comentarios:</label>
        <input v-model="formData.comments" type="text">
      </div>
      
      <button type="submit">Añadir Libro</button>
    </form>
  </div>
</template>

<script setup>
import { reactive } from 'vue';
import { useBookStore } from '@/stores/books';

const bookStore = useBookStore();

// Datos reactivos del formulario
const formData = reactive({
  idModule: '', // Cambiado de moduleCode a idModule
  publisher: '',
  price: 0,
  pages: 0,
  status: 'good',
  comments: ''
});

async function submitForm() {
  // Creamos el objeto libro. 
  // NOTA: json-server crea el 'id' automáticamente.
  // Añadimos idUser: 2 hardcodeado como pide la práctica para simular que somos nosotros.
  const newBook = {
    ...formData,
    idUser: 2, 
    soldDate: "" 
  };

  await bookStore.addBook(newBook);

  // Limpiar formulario
  formData.idModule = '';
  formData.publisher = '';
  formData.price = 0;
  formData.pages = 0;
  formData.comments = '';
  
  alert("Libro añadido correctamente (mira la lista abajo)");
}
</script>

<style scoped>
#form { margin: 20px auto; max-width: 500px; padding: 20px; border: 1px solid #ddd; border-radius: 8px; background: #f9f9f9; text-align: left;}
form div { margin-bottom: 15px; }
label { display: inline-block; width: 100px; font-weight: bold; }
input[type="text"], input[type="number"] { padding: 5px; width: 60%; }
button { background-color: #22333B; color: white; padding: 10px 20px; border: none; cursor: pointer; margin-top: 10px; }
button:hover { background-color: #3a5360; }
</style>