import { createRouter, createWebHistory } from "vue-router";
import BooksList from "../components/BooksList.vue";
import BookForm from "../components/BookForm.vue";
import AppAbout from "../components/AppAbout.vue";
import BooksCart from "../components/BooksCart.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: BooksList,
    },
    {
      path: "/add-book",
      name: "add",
      component: BookForm,
    },
    // FALTABA ESTA RUTA DE EDITAR:
    {
      path: "/edit-book/:id",
      name: "edit",
      component: BookForm,
      props: true,
    },
    {
      path: "/about",
      name: "about",
      component: AppAbout,
    },
    {
      path: "/cart",
      name: "cart",
      component: BooksCart,
    },
  ],
});

export default router;
