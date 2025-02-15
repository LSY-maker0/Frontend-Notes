import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: '/',
    redirect: '/login',
  },
  {
    path: '/home',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
  },
  {
    path: '/menu',
    name: 'Menu',
    component: () => import('@/views/Menu.vue'),
  },
  {
    path: '/community',
    name: 'Community',
    component: () => import('@/views/Community.vue'),
  },
  {
    path: '/person',
    name: 'Person',
    component: () => import('@/views/Person.vue'),
  },
  {
    path: '/identify',
    name: 'Identify',
    component: () => import('@/views/Identify.vue'),
  },
  {
    path: '/cookstep',
    name: 'cookStep',
    component: () => import('@/views/cookStep.vue'),
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue'),
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router;