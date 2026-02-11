import { createRouter, createWebHistory } from 'vue-router'
import UserList from '../views/UserList.vue'
import Login from '../views/Login.vue'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'Home',
      redirect: '/users'
    },
    {
      path: '/login',
      name: 'Login',
      component: Login,
      meta: { public: true }
    },
    {
      path: '/users',
      name: 'UserList',
      component: UserList
    }
  ]
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  authStore.initAuth()

  if (to.meta.public) {
    next()
  } else if (!authStore.isLoggedIn()) {
    next('/login')
  } else {
    next()
  }
})

export default router
