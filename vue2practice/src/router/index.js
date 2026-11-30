import FinalesDisponibles from '@/views/FinalesDisponibles.vue'
import LandingView from '@/views/LandingView.vue'
import PruebaCodigo from '@/views/PruebaCodigo.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "landing",
      component: LandingView,
    },
    {
      path: "/game",
      name: "game",
      component: PruebaCodigo,
    },
    {
      path: "/finals",
      name:"finals",
      component: FinalesDisponibles,
    },
  ],
})

export default router
