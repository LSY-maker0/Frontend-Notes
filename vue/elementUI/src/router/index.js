import { createRouter, createWebHistory } from 'vue-router'   // 创建路由

const routes = [
  {
    path: '/',
    redirect: '/login',    // 重定向
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/Login.vue')
  },
  {
    path: '/layout',
    name: 'layout',
    component: () => import('../views/Layout.vue'),
    children: [
      {
        path: '/layout',
        redirect: '/aima'
      },
      {
        path: '/aima',
        name: 'aima',
        component: () => import('../views/Aima.vue')
      },
      {
        path: '/longma',
        name: 'longma',
        component: () => import('../views/longma.vue')
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes: routes,
})

export default router