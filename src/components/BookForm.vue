<template>
  <div id="form">
    <Form :validation-schema="schema" :initial-values="formData" @submit="onSubmit" v-if="!isEditing || formData.id">

      <legend>{{ isEditing ? 'Editar libro' : 'Añadir un nuevo libro' }}</legend>

      <div v-if="isEditing">
        <label>ID:</label>
        <Field name="id" type="text" disabled class="input-disabled" />
      </div>

      <div class="form-group">
        <label for="idModule">Módulo:</label>
        <Field name="idModule" as="select" class="form-control">
          <option value="" disabled>-- Selecciona un módulo --</option>
          <option v-for="mod in bookStore.modules" :key="mod.code" :value="mod.code">
            {{ mod.cliteral }} ({{ mod.code }})
          </option>
        </Field>
        <ErrorMessage name="idModule" class="error" />
      </div>

      <div class="form-group">
        <label for="publisher">Editorial:</label>
        <Field name="publisher" type="text" />
        <ErrorMessage name="publisher" class="error" />
      </div>

      <div class="form-group">
        <label for="price">Precio:</label>
        <Field name="price" type="number" step="0.01" />
        <ErrorMessage name="price" class="error" />
      </div>

      <div class="form-group">
        <label for="pages">Páginas:</label>
        <Field name="pages" type="number" />
        <ErrorMessage name="pages" class="error" />
      </div>

      <div class="form-group">
        <label>Estado:</label><br>
        <div class="radio-group">
          <label>
            <Field name="status" type="radio" value="new" /> Nuevo
          </label>
          <label>
            <Field name="status" type="radio" value="good" /> Bueno
          </label>
          <label>
            <Field name="status" type="radio" value="bad" /> Malo
          </label>
        </div>
        <ErrorMessage name="status" class="error" />
      </div>

      <div class="form-group">
        <label for="photo">Imagen (URL):</label>
        <Field name="photo" type="text" placeholder="Ej: portada.jpg" />
        <ErrorMessage name="photo" class="error" />
      </div>

      <div class="form-group">
        <label for="comments">Comentarios:</label>
        <Field name="comments" type="text" />
      </div>

      <div class="form-buttons">
        <button type="submit" class="btn-primary">
          {{ isEditing ? 'Modificar' : 'Añadir' }}
        </button>
        <button type="button" @click="handleReset" class="btn-secondary">
          {{ isEditing ? 'Restaurar' : 'Limpiar' }}
        </button>
      </div>
    </Form>
  </div>
</template>

<script setup>
import { reactive, computed, onMounted, watch, ref } from 'vue';
import { useBookStore } from '@/stores/books';
import { useRoute, useRouter } from 'vue-router';
import api from '@/services/api';
import { Form, Field, ErrorMessage } from 'vee-validate';
import * as yup from 'yup';

const bookStore = useBookStore();
const route = useRoute();
const router = useRouter();

const isEditing = computed(() => !!route.params.id);

// Esquema yup

const schema = yup.object({
  idModule: yup.string().required("Debes seleccionar un módulo válido"),
  publisher: yup.string()
    .required("El nombre es obligatorio")
    .min(10, "El nombre debe tener al menos 10 caracteres"),
  price: yup.number()
    .typeError("Debe ser un número")
    .required("El precio es obligatorio")
    .positive("El precio debe ser mayor que 0"),
  pages: yup.number()
    .typeError("Debe ser un número")
    .required("El stock es obligatorio")
    .integer("Debe ser un número entero")
    .min(0, "El stock no puede ser negativo"),
  status: yup.string().required("El estado es obligatorio"),
  photo: yup.string()
    .nullable()
    .notRequired()
    .matches(/\.(webp|png|jpeg|jpg)$/i, {
      message: 'La imagen debe acabar en .webp, .png o .jpeg',
      excludeEmptyString: true
    })
});

const formData = ref({
  id: '',
  idModule: '',
  publisher: '',
  price: 0,
  pages: 0,
  status: 'good',
  photo: '',
  comments: ''
});

async function loadBookData() {
  await bookStore.fetchModules();

  if (isEditing.value) {
    const id = route.params.id;
    let book = bookStore.getBookById(id);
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
    formData.value = {
      id: book.id,
      idModule: book.idModule,
      publisher: book.publisher,
      price: book.price,
      pages: book.pages,
      status: book.status,
      photo: book.photo || '',
      comments: book.comments
    };
  } else {
    // Reset
    formData.value = {
      idModule: '',
      publisher: '',
      price: 0,
      pages: 0,
      status: 'good',
      photo: '',
      comments: ''
    };
  }
}

onMounted(() => {
  loadBookData();
});

watch(
  () => route.path,
  (newPath) => {
    if (newPath === '/add-book') {
      formData.value = {
        idModule: '',
        publisher: '',
        price: 0,
        pages: 0,
        status: 'good',
        photo: '',
        comments: ''
      };
    } else if (route.params.id) {
      loadBookData();
    }
  }
);

async function onSubmit(values) {
  if (isEditing.value) {
    const updatedBook = {
      id: route.params.id,
      ...values,
      idUser: 2
    };
    await bookStore.updateBook(updatedBook);
  } else {
    const newBook = {
      ...values,
      idUser: 2,
      soldDate: ""
    };
    await bookStore.addBook(newBook);
  }
  router.push('/');
}

function handleReset() {
  loadBookData();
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

.form-group {
  margin-bottom: 15px;
}

label {
  display: inline-block;
  width: 150px;
  font-weight: bold;
  vertical-align: top;
}

select,
input[type="text"],
input[type="number"] {
  padding: 5px;
  width: 60%;
  border: 1px solid #ccc;
  border-radius: 4px;
}

select {
  background-color: white;
}

.input-disabled {
  background-color: #e9ecef;
  color: #6c757d;
}

.radio-group {
  display: inline-block;
}

.radio-group label {
  width: auto;
  margin-right: 15px;
  font-weight: normal;
}

.error {
  display: block;
  color: #dc3545;
  font-size: 0.875em;
  margin-top: 5px;
  margin-left: 150px;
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