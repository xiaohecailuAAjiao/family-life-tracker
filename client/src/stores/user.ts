import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { login as loginApi, getCurrentUser } from '../api/auth.ts'
import { getToken, setToken, removeToken } from '../utils/auth.ts'

export const useUserStore = defineStore('user', () => {
  const token = ref<string | null>(getToken())
  const userInfo = ref<any>(null)

  const isLoggedIn = computed(() => !!token.value)

  async function login(username: string, password: string) {
    const res: any = await loginApi({ username, password })
    if (res.code === 0) {
      token.value = res.data.token
      setToken(res.data.token)
      userInfo.value = res.data.user
      return res.data
    }
    throw new Error(res.message || '登录失败')
  }

  async function fetchUser() {
    try {
      const res: any = await getCurrentUser()
      if (res.code === 0) {
        userInfo.value = res.data
      }
    } catch (error) {
      console.error('获取用户信息失败:', error)
    }
  }

  function logout() {
    token.value = null
    userInfo.value = null
    removeToken()
  }

  return {
    token,
    userInfo,
    isLoggedIn,
    login,
    fetchUser,
    logout,
  }
})
