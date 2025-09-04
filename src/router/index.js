import { createRouter, createWebHistory } from "vue-router";
import Home from "../Views/HomeView.vue";
import CarListView from "../Views/CarListView.vue";

const routes = [
  { path: "/", component: Home },
  { path: "/cars", component: CarListView },
];
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
