<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 px-4">
    <div class="w-full max-w-md">
      <!-- Brand Card -->
      <div class="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl shadow-blue-100/50 p-8 border border-white/50">
        <!-- Logo & Title -->
        <div class="text-center mb-8">
          <div class="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#4A90D9] to-[#6BB0F7] rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200/50 transform hover:scale-105 transition-transform duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
          </div>
          <h1 class="text-2xl font-bold text-gray-800">家庭生活记账</h1>
          <p class="text-sm text-gray-400 mt-1">记录生活的每一笔美好</p>
        </div>

        <!-- Login Form -->
        <form @submit.prevent="handleLogin" class="space-y-5">
          <!-- Username -->
          <div class="space-y-1.5">
            <label class="text-sm font-medium text-gray-600 ml-1">用户名</label>
            <input
              v-model="form.username"
              type="text"
              placeholder="请输入用户名"
              class="w-full h-11 px-4 bg-gray-50/80 border border-gray-200 rounded-xl text-gray-700 placeholder-gray-350 focus:outline-none focus:border-[#4A90D9] focus:ring-2 focus:ring-[#4A90D9]/10 transition-all duration-200"
            />
          </div>

          <!-- Password -->
          <div class="space-y-1.5">
            <label class="text-sm font-medium text-gray-600 ml-1">密码</label>
            <div class="relative">
              <input
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="请输入密码"
                class="w-full h-11 px-4 pr-12 bg-gray-50/80 border border-gray-200 rounded-xl text-gray-700 placeholder-gray-350 focus:outline-none focus:border-[#4A90D9] focus:ring-2 focus:ring-[#4A90D9]/10 transition-all duration-200"
                @keyup.enter="handleLogin"
              />
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <Eye v-if="!showPassword" class="w-5 h-5" />
                <EyeOff v-else class="w-5 h-5" />
              </button>
            </div>
          </div>

          <!-- Login Button -->
          <button
            type="submit"
            :disabled="loading"
            class="w-full h-11 bg-gradient-to-r from-[#4A90D9] to-[#6BB0F7] text-white font-medium rounded-xl shadow-lg shadow-blue-200/40 hover:shadow-xl hover:shadow-blue-300/40 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:transform-none transition-all duration-200 cursor-pointer"
          >
            <span v-if="!loading">登 录</span>
            <span v-else class="flex items-center justify-center gap-2">
              <svg class="animate-spin w-4 h-4" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" fill="none" opacity=".25"/><path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" stroke-width="3" fill="none"/></svg>
              登录中...
            </span>
          </button>
        </form>

        <!-- Default Account Hint -->
        <div class="mt-6 pt-5 border-t border-gray-100">
          <p class="text-xs text-gray-400 text-center">
            默认账号：
            <span class="font-mono font-semibold text-[#4A90D9]">admin</span>
            /
            <span class="font-mono font-semibold text-[#4A90D9]">123456</span>
          </p>
        </div>
      </div>

      <!-- Footer -->
      <p class="text-center text-xs text-gray-300 mt-6">
        家庭生活记录管理系统 v1.0
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Eye, EyeOff } from 'lucide-vue-next'
import { useUserStore } from '../stores/user.ts'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const form = reactive({
  username: '',
  password: '',
})
const showPassword = ref(false)
const loading = ref(false)

async function handleLogin() {
  if (!form.username.trim()) {
    ElMessage.warning('请输入用户名')
    return
  }
  if (!form.password) {
    ElMessage.warning('请输入密码')
    return
  }

  loading.value = true
  try {
    await userStore.login(form.username, form.password)
    ElMessage.success('登录成功！')
    const redirect = (route.query.redirect as string) || '/'
    router.push(redirect)
  } catch (error: any) {
    console.error('Login error:', error)
    // Error is already shown by interceptor for API errors
    if (error.message && !error.response) {
      ElMessage.error(error.message || '登录失败，请重试')
    }
  } finally {
    loading.value = false
  }
}
</script>
