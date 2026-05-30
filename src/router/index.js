import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Regist from '../views/Regist.vue'
import ShowSchedule from '../views/ShowSchedule.vue'

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/regist',
    name: 'Regist',
    component: Regist
  },
  {
    path: '/showSchedule',
    name: 'ShowSchedule',
    component: ShowSchedule,
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Global route guard
router.beforeEach((to, from, next) => {
  const isLoggedIn = sessionStorage.getItem('loginUser') !== null
  
  if (to.meta.requiresAuth && !isLoggedIn) {
    next('/login')
  } else {
    next()
  }
})

export default router