import { createRouter, createWebHistory } from 'vue-router'
import login from '../views/login'

const routes = [
  {
    path: 'login',
    component: Login
  },
  {
    path: '/Home',
    component: () => import('../views/home.vue')
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router