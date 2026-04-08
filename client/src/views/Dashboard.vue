<template>
  <div class="min-h-screen pb-20 pt-14">
    <AppHeader />

    <main class="max-w-lg mx-auto px-4 py-6 space-y-6">
      <!-- Welcome Banner -->
      <div class="relative bg-gradient-to-br from-[#4A90D9] via-[#5BA0E8] to-[#7BB3F5] rounded-2xl p-6 text-white overflow-hidden shadow-lg shadow-blue-200/40">
        <!-- Decorative circles -->
        <div class="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/10" />
        <div class="absolute -left-4 -bottom-4 w-24 h-24 rounded-full bg-white/8" />
        <div class="absolute right-12 top-2 w-16 h-16 rounded-full bg-white/5" />

        <div class="relative z-10">
          <p class="text-sm opacity-90 mb-1">{{ greeting }}</p>
          <h2 class="text-xl font-bold mb-1">{{ userStore.userInfo?.nickname || '管理员' }} 👋</h2>
          <p class="text-xs opacity-75 mt-2">{{ todayStr }}</p>
        </div>
      </div>

      <!-- Quick Stats (optional) -->
      <div v-if="quickStats.length > 0" class="grid grid-cols-3 gap-3">
        <div
          v-for="(stat, idx) in quickStats"
          :key="idx"
          class="bg-white rounded-xl p-3.5 border border-gray-100 shadow-sm"
        >
          <p class="text-[10px] text-gray-400 mb-1">{{ stat.label }}</p>
          <p class="text-base font-bold" :style="{ color: stat.color }">{{ stat.value }}</p>
        </div>
      </div>

      <!-- Module Cards Grid -->
      <section>
        <h3 class="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">功能模块2</h3>
        <div class="grid grid-cols-2 gap-3">
          <ModuleCard
            title="日常开支"
            description="记录家庭每一笔开销"
            :icon="Wallet"
            color="#4A90D9"
            to="/expense"
          />
          <ModuleCard
            title="家庭相册"
            description="珍藏每一个温馨瞬间"
            :icon="Camera"
            color="#E8794A"
            disabled
          />
          <ModuleCard
            title="日程安排"
            description="管理家庭成员的日程"
            :icon="Calendar"
            color="#38A169"
            disabled
          />
          <ModuleCard
            title="健康记录"
            description="关注家人的健康状况"
            :icon="Heart"
            color="#E53E3E"
            disabled
          />
        </div>
      </section>

      <!-- Recent Expenses Summary -->
      <section class="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
        <div class="flex items-center justify-between mb-3">
          <h3 class="text-sm font-semibold text-gray-700 flex items-center gap-1.5">
            <TrendingUp class="w-4 h-4 text-[#4A90D9]" />
            最近动态
          </h3>
          <router-link to="/expense" class="text-xs text-[#4A90D9] hover:underline">查看全部</router-link>
        </div>
        <div v-if="recentExpenses.length > 0" class="space-y-2">
          <div
            v-for="item in recentExpenses"
            :key="item.id"
            class="flex items-center justify-between py-2 border-b border-gray-50 last:border-0"
          >
            <div class="flex items-center gap-2.5 min-w-0">
              <div
                class="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                :style="{ backgroundColor: getCategoryColor(item.category) + '15' }"
              >
                <span class="text-xs font-medium" :style="{ color: getCategoryColor(item.category) }">
                  {{ getCategoryLabel(item.category) }}
                </span>
              </div>
              <div class="min-w-0">
                <p class="text-sm text-gray-700 truncate">{{ item.note || getCategoryLabel(item.category) }}</p>
                <p class="text-[10px] text-gray-300">{{ item.expense_date }}</p>
              </div>
            </div>
            <span class="text-sm font-semibold text-red-400 ml-2 shrink-0">-¥{{ Number(item.amount).toFixed(2) }}</span>
          </div>
        </div>
        <div v-else class="py-6 text-center text-gray-300 text-sm">
          暂无开支记录，点击上方「日常开支」开始记账吧~
        </div>
      </section>
    </main>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { Wallet, Camera, Calendar, Heart, TrendingUp } from 'lucide-vue-next'
import AppHeader from '../components/AppHeader.vue'
import AppFooter from '../components/AppFooter.vue'
import ModuleCard from '../components/ModuleCard.vue'
import { useUserStore } from '../stores/user.ts'
import { getGreeting, formatDate } from '../utils/formatters.ts'
import * as expenseApi from '../api/expense.ts'

const userStore = useUserStore()

const greeting = computed(() => getGreeting())
const todayStr = computed(() => {
  const now = new Date()
  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  return `${formatDate(now.toISOString())} ${weekdays[now.getDay()]}`
})

const recentExpenses = ref<any[]>([])
const quickStats = computed(() => [])

// Category helpers
const categoryMap: Record<string, { label: string; color: string }> = {
  DINING: { label: '餐饮', color: '#FF6B35' },
  TRANSPORT: { label: '交通', color: '#4A90D9' },
  SHOPPING: { label: '购物', color: '#E8794A' },
  MEDICAL: { label: '医疗', color: '#38A169' },
  EDUCATION: { label: '教育', color: '#805AD5' },
  ENTERTAINMENT: { label: '娱乐', color: '#ED8936' },
  HOUSING: { label: '居住', color: '#4299E1' },
  OTHER: { label: '其他', color: '#718096' },
}

function getCategoryLabel(cat: string): string {
  return categoryMap[cat]?.label || cat
}

function getCategoryColor(cat: string): string {
  return categoryMap[cat]?.color || '#718096'
}

async function fetchRecentExpenses() {
  try {
    const res: any = await expenseApi.getExpenseList({ page: 1, pageSize: 5 })
    if (res.code === 0) {
      recentExpenses.value = res.data.list
    }
  } catch {
    // Silently fail for dashboard
  }
}

onMounted(async () => {
  if (!userStore.userInfo && userStore.isLoggedIn) {
    await userStore.fetchUser()
  }
  await fetchRecentExpenses()
})
</script>
