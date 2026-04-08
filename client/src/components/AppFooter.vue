<template>
  <nav class="fixed bottom-0 left-0 right-0 h-16 bg-white/90 backdrop-blur-md border-t border-gray-100 z-50 px-4">
    <div class="max-w-lg mx-auto h-full flex items-center justify-around">
      <router-link
        v-for="item in navItems"
        :key="item.path"
        :to="item.path"
        class="flex flex-col items-center justify-center gap-0.5 px-4 py-1 rounded-xl transition-all duration-200 min-w-[64px]"
        :class="isActive(item.path)
          ? 'text-[#4A90D9]'
          : 'text-gray-400 hover:text-gray-500'"
        @click="handleNavClick(item)"
      >
        <component :is="item.icon" class="w-5 h-5" />
        <span class="text-xs font-medium">{{ item.label }}</span>
      </router-link>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { Home, Wallet, User } from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()

const navItems = [
  { path: '/', label: '首页', icon: Home },
  { path: '/expense', label: '开支', icon: Wallet },
  { path: '#', label: '我的', icon: User },
]

function isActive(path: string): boolean {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

function handleNavClick(item: any) {
  if (item.path === '#') {
    // Reserved - coming soon
    return
  }
}
</script>
