<template>
  <div id="form">
    <form @submit.prevent="submitForm">
      <legend>{{ isEditing ? 'Editar libro' : 'Añadir un nuevo libro' }}</legend>
      
      <div v-if="isEditing">
        <label>ID:</label>
        <input :value="route.params.id" disabled type="text">
      </div>
      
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
      
      <div class="form-buttons">
        <button type="submit" class="btn-primary">
            {{ isEditing ? 'Modificar' : 'Añadir' }}
        </button>

        <button type="button" @click="handleReset" class="btn-secondary">
            {{ isEditing ? 'Restaurar' : 'Limpiar' }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { reactive, computed, onMounted } from 'vue';
import { useBookStore } from '@/stores/books';
import { useRoute, useRouter } from 'vue-router';
import api from '@/services/api';

const bookStore = useBookStore();
const route = useRoute();
const router = useRouter();

const isEditing = computed(() => !!route.params.id);

const formData = reactive({
  idModule: '',
  publisher: '',
  price: 0,
  pages: 0,
  status: 'good',
  comments: ''
});

async function loadBookData() {
  if (isEditing.value) {
    const id = route.params.id;
    // Buscamos en el store local
    let book = bookStore.getBookById(id);
    
    // Si no está pedimos a la API
    if (!book) {
      try {
        const response = await api.getBook(id);
        book = response.data;
      } catch (e) {
        console.error("Libro no encontrado");
        router.push('/');
        return;
      }
    }
    
    // Rellenamos el formulario
    Object.assign(formData, {
      idModule: book.idModule,
      publisher: book.publisher,
      price: book.price,
      pages: book.pages,
      status: book.status,
      comments: book.comments
    });
  }
}

// Al montar el componente, intentamos cargar datos
onMounted(() => {
  loadBookData();
});

async function submitForm() {
  if (isEditing.value) {
    // MODIFICAR
    const updatedBook = {
        id: route.params.id, // El ID viene en URL
        ...formData,
        idUser: 2 // Mantenemos usuario fijo
    };
    await bookStore.updateBook(updatedBook);
  } else {
    // AÑADIR
    const newBook = {
      ...formData,
      idUser: 2,
      soldDate: ""
    };
    await bookStore.addBook(newBook);
  }
  
  // volvemos a la lista
  router.push('/');
}

function handleReset() {
  if (isEditing.value) {
    // Si editamos, restauramos los datos originales del libro
    loadBookData();
  } else {
    // Si añadimos, limpiamos todo
    formData.idModule = '';
    formData.publisher = '';
    formData.price = 0;
    formData.pages = 0;
    formData.comments = '';
    formData.status = 'good';
  }
}
</script>

<style scoped>
  #form {
    margin: 20px auto;
    max-width: 500px;
    padding: 20px;
    border: 1px solid #ddd;
    border-radius: 8px;
    background: #f9f9f9;
    text-align: left;
  }

  form div {
    margin-bottom: 15px;
  }

  label {
    display: inline-block;
    width: 100px;
    font-weight: bold;
  }

  input[type="text"],
  input[type="number"] {
    padding: 5px;
    width: 60%;
  }

  .form-buttons {
    display: flex;
    gap: 10px;
    margin-top: 20px;
  }

  .btn-primary {
    background-color: #22333B;
    color: white;
    padding: 10px 20px;
    border: none;
    cursor: pointer;
    flex: 1;
  }

  .btn-primary:hover {
    background-color: #3a5360;
  }

  .btn-secondary {
    background-color: #bbb;
    color: white;
    padding: 10px 20px;
    border: none;
    cursor: pointer;
    flex: 1;
  }

  .btn-secondary:hover {
    background-color: #999;
  }
</style>