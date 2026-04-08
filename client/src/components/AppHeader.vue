<template>
  <header class="fixed top-0 left-0 right-0 h-14 bg-white/80 backdrop-blur-md border-b border-gray-100 z-50 px-4 flex items-center justify-between">
    <!-- Left: Logo -->
    <div class="flex items-center gap-2">
      <div class="w-8 h-8 bg-gradient-to-br from-[#4A90D9] to-[#6BB0F7] rounded-lg flex items-center justify-center shadow-sm">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        </svg>
      </div>
      <span class="font-semibold text-gray-700 text-sm">家庭记账</span>
    </div>

    <!-- Right: User info -->
    <div class="flex items-center gap-3">
      <span v-if="userStore.userInfo?.nickname" class="text-sm text-gray-500 hidden sm:block">
        {{ userStore.userInfo.nickname }}
      </span>
      <button
        @click="handleLogout"
        class="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200 cursor-pointer"
      >
        <LogOut class="w-4 h-4" />
        <span class="hidden sm:inline">退出</span>
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { LogOut } from 'lucide-vue-next'
import { useUserStore } from '../stores/user.ts'
import { ElMessageBox, ElMessage } from 'element-plus'

const router = useRouter()
const userStore = useUserStore()

async function handleLogout() {
  try {
    await ElMessageBox.confirm('确定要退出登录吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
    userStore.logout()
    ElMessage.success('已退出登录')
    router.push('/login')
  } catch {
    // Cancelled
  }
}
</script>
