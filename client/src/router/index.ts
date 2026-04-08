import { createRouter, createWebHistory } from 'vue-router'
import { isAuthenticated } from '../utils/auth.ts'

const routes: import('vue-router').RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue'),
    meta: { title: '登录', requiresAuth: false },
  },
  {
    path: '/',
    name: 'Dashboard',
    component: () => import('../views/Dashboard.vue'),
    meta: { title: '首页', requiresAuth: true },
  },
  {
    path: '/expense',
    name: 'Expense',
    component: () => import('../views/Expense.vue'),
    meta: { title: '日常开支', requiresAuth: true },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Navigation guard
router.beforeEach((to, _from, next) => {
  document.title = `${to.meta.title || ''} - 家庭生活记账`

  const authRequired = to.meta.requiresAuth !== false
  const isAuthed = isAuthenticated()

  if (authRequired && !isAuthed) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
  } else if (to.name === 'Login' && isAuthed) {
    next({ name: 'Dashboard' })
  } else {
    next()
  }
})

export default router
