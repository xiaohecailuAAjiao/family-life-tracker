<template>
  <div class="min-h-screen pb-20 pt-14 bg-[#F5F7FA]">
    <AppHeader />

    <main class="max-w-lg mx-auto px-4 py-5 space-y-4">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <h1 class="text-xl font-bold text-gray-800">日常开支</h1>
        <button
          @click="openAddDialog"
          class="flex items-center gap-1.5 h-9 px-4 bg-gradient-to-r from-[#4A90D9] to-[#6BB0F7] text-white text-sm font-medium rounded-xl shadow-md shadow-blue-200/40 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
        >
          <Plus class="w-4 h-4" />
          新增
        </button>
      </div>

      <!-- Filters -->
      <div class="flex gap-2 flex-wrap">
        <input
          v-model="filterStartDate"
          type="date"
          class="h-9 px-3 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 focus:outline-none focus:border-[#4A90D9] transition-colors cursor-pointer"
        />
        <input
          v-model="filterEndDate"
          type="date"
          class="h-9 px-3 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 focus:outline-none focus:border-[#4A90D9] transition-colors cursor-pointer"
        />
        <select
          v-model="expenseStore.filters.category"
          class="h-9 px-3 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 focus:outline-none focus:border-[#4A90D9] transition-colors cursor-pointer"
        >
          <option value="">全部分类</option>
          <option v-for="(label, key) in categoryOptions" :key="key" :value="key">{{ label }}</option>
        </select>
        <button
          @click="applyFilters"
          class="h-9 px-3 bg-white border border-gray-200 rounded-lg text-sm text-gray-500 hover:text-[#4A90D9] hover:border-[#4A90D9] transition-all cursor-pointer"
        >
          筛选
        </button>
        <button
          @click="resetFilters"
          class="h-9 px-3 bg-white border border-gray-200 rounded-lg text-sm text-gray-400 hover:text-red-400 hover:border-red-300 transition-all cursor-pointer"
        >
          重置
        </button>
      </div>

      <!-- Stats Overview Cards -->
      <div class="grid grid-cols-3 gap-2.5">
        <div class="bg-white rounded-xl p-3.5 shadow-sm border border-gray-100">
          <p class="text-[10px] text-gray-400 mb-1">本月支出</p>
          <p class="text-base font-bold text-red-400">¥{{ stats.total.toFixed(2) }}</p>
        </div>
        <div class="bg-white rounded-xl p-3.5 shadow-sm border border-gray-100">
          <p class="text-[10px] text-gray-400 mb-1">记录笔数</p>
          <p class="text-base font-bold text-[#4A90D9]">{{ expenseStore.pagination.total }}</p>
        </div>
        <div class="bg-white rounded-xl p-3.5 shadow-sm border border-gray-100">
          <p class="text-[10px] text-gray-400 mb-1">分类数</p>
          <p class="text-base font-bold text-green-500">{{ stats.byCategory.length || '-' }}</p>
        </div>
      </div>

      <!-- Charts Section (collapsible) -->
      <div v-if="stats.byCategory.length > 0" class="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-semibold text-gray-700">月度统计</h3>
          <button
            @click="showCharts = !showCharts"
            class="text-xs text-gray-400 hover:text-[#4A90D9] transition-colors cursor-pointer"
          >
            {{ showCharts ? '收起' : '展开' }}
          </button>
        </div>

        <div v-show="showCharts" class="space-y-5">
          <!-- Pie Chart -->
          <div>
            <p class="text-xs text-gray-400 mb-2">分类占比</p>
            <div ref="pieChartRef" style="width: 100%; height: 220px;" />
          </div>
          <!-- Bar Chart -->
          <div>
            <p class="text-xs text-gray-400 mb-2">近30天趋势</p>
            <div ref="barChartRef" style="width: 100%; height: 180px;" />
          </div>
        </div>
      </div>

      <!-- Expense List -->
      <div class="space-y-3">
        <!-- Grouped by date -->
        <template v-if="Object.keys(groupedExpenses).length > 0">
          <div v-for="(group, dateKey) in groupedExpenses" :key="dateKey" class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <!-- Date header -->
            <div class="px-4 py-2.5 bg-gray-50/80 border-b border-gray-50 flex items-center justify-between">
              <span class="text-xs font-semibold text-gray-500">{{ formatDateLabel(String(dateKey)) }}</span>
              <span class="text-xs font-bold text-red-400">¥{{ getGroupTotal(group).toFixed(2) }}</span>
            </div>
            <!-- Items -->
            <div v-for="item in group" :key="item.id" class="px-4 py-3 flex items-center justify-between hover:bg-gray-50/30 transition-colors group/item">
              <div class="flex items-center gap-3 min-w-0 flex-1">
                <div
                  class="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold"
                  :style="{ backgroundColor: getCategoryColor(item.category) + '15', color: getCategoryColor(item.category) }"
                >
                  {{ getCategoryIcon(item.category) }}
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-2">
                    <span class="text-sm font-medium text-gray-700 truncate">{{ item.note || getCategoryLabel(item.category) }}</span>
                    <span class="text-[10px] px-1.5 py-0.5 rounded bg-gray-100 text-gray-400 shrink-0">{{ getCategoryLabel(item.category) }}</span>
                  </div>
                </div>
              </div>
              <div class="flex items-center gap-2 ml-2 shrink-0">
                <span class="text-sm font-semibold text-red-400 tabular-nums">¥{{ Number(item.amount).toFixed(2) }}</span>
                <el-dropdown trigger="click" class="opacity-0 group-hover/item:opacity-100 transition-opacity">
                  <button class="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                    <MoreHorizontal class="w-4 h-4 text-gray-400" />
                  </button>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item @click="openEditDialog(item)">编辑</el-dropdown-item>
                      <el-dropdown-item divided class="text-red-500" @click="handleDelete(item)">删除</el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
              </div>
            </div>
          </div>
        </template>

        <!-- Empty state -->
        <div v-if="!expenseStore.loading && Object.keys(groupedExpenses).length === 0" class="py-12 text-center">
          <div class="w-20 h-20 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <Wallet class="w-8 h-8 text-gray-300" />
          </div>
          <p class="text-sm text-gray-400 mb-1">暂无开支记录</p>
          <p class="text-xs text-gray-300">点击右上角「新增」开始记账吧~</p>
        </div>

        <!-- Load more / Pagination -->
        <div v-if="expenseStore.pagination.page < expenseStore.pagination.totalPages" class="flex justify-center py-2">
          <button
            @click="loadMore"
            :disabled="expenseStore.loading"
            class="h-9 px-6 text-sm text-[#4A90D9] bg-blue-50 hover:bg-blue-100 rounded-full transition-colors disabled:opacity-50 cursor-pointer"
          >
            加载更多
          </button>
        </div>
      </div>
    </main>

    <AppFooter />

    <!-- Add/Edit Dialog -->
    <el-dialog
      :model-value="dialogVisible"
      :title="isEditing ? '编辑开支' : '新增开支'"
      width="360px"
      :close-on-click-modal="false"
      @close="closeDialog"
      class="expense-dialog"
    >
      <form class="space-y-4 mt-1" @submit.prevent="handleSubmit">
        <!-- Amount -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium text-gray-600 ml-1">金额 *</label>
          <div class="relative">
            <span class="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-red-400">¥</span>
            <input
              v-model.number="formData.amount"
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
              required
              class="w-full h-11 pl-9 pr-4 bg-gray-50 border border-gray-200 rounded-xl text-lg font-bold text-gray-700 placeholder-gray-300 focus:outline-none focus:border-[#4A90D9] focus:ring-2 focus:ring-[#4A90D9]/10"
            />
          </div>
        </div>

        <!-- Category Grid -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium text-gray-600 ml-1">分类 *</label>
          <div class="grid grid-cols-4 gap-2">
            <button
              v-for="(info, key) in categoryOptions"
              :key="key"
              type="button"
              @click="formData.category = key as any"
              class="flex flex-col items-center gap-1 p-2.5 rounded-xl border transition-all duration-200 cursor-pointer"
              :class="formData.category === key
                ? 'border-[#4A90D9] bg-blue-50 shadow-sm'
                : 'border-gray-200 bg-white hover:border-gray-300'"
            >
              <span class="text-lg">{{ info.icon }}</span>
              <span class="text-[10px] font-medium" :class="formData.category === key ? 'text-[#4A90D9]' : 'text-gray-500'">
                {{ info.label }}
              </span>
            </button>
          </div>
        </div>

        <!-- Date -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium text-gray-600 ml-1">日期 *</label>
          <input
            v-model="formData.expense_date"
            type="date"
            required
            class="w-full h-11 px-4 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:border-[#4A90D9] focus:ring-2 focus:ring-[#4A90D9]/10 cursor-pointer"
          />
        </div>

        <!-- Note -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium text-gray-600 ml-1">备注</label>
          <input
            v-model="formData.note"
            type="text"
            placeholder="添加备注信息..."
            maxlength="100"
            class="w-full h-11 px-4 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-[#4A90D9] focus:ring-2 focus:ring-[#4A90D9]/10"
          />
        </div>
      </form>

      <template #footer>
        <div class="flex gap-3">
          <button
            @click="closeDialog"
            class="flex-1 h-10 bg-gray-100 text-gray-500 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors cursor-pointer"
          >
            取消
          </button>
          <button
            @click="handleSubmit"
            :disabled="submitting"
            class="flex-1 h-10 bg-gradient-to-r from-[#4A90D9] to-[#6BB0F7] text-white rounded-xl text-sm font-medium shadow-md shadow-blue-200/40 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed transition-all cursor-pointer"
          >
            {{ submitting ? '提交中...' : (isEditing ? '保存修改' : '确认添加') }}
          </button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive, watch, onMounted, nextTick } from 'vue'
import { Plus, Wallet, MoreHorizontal } from 'lucide-vue-next'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as echarts from 'echarts'
import AppHeader from '../components/AppHeader.vue'
import AppFooter from '../components/AppFooter.vue'
import { useExpenseStore } from '../stores/expense.ts'
import { formatDate } from '../utils/formatters.ts'

const expenseStore = useExpenseStore()
const showCharts = ref(false)
const filterStartDate = ref('')
const filterEndDate = ref('')

// Category definitions
const categoryMap: Record<string, { label: string; color: string; icon: string }> = {
  DINING: { label: '餐饮', color: '#FF6B35', icon: '\u{1F374}' },
  TRANSPORT: { label: '交通', color: '#4A90D9', icon: '\u{1F697}' },
  SHOPPING: { label: '购物', color: '#E8794A', icon: '\u{1F6CD}' },
  MEDICAL: { label: '医疗', color: '#38A169', icon: '\u{2695}\uFE0F' },
  EDUCATION: { label: '教育', color: '#805AD5', icon: '\u{1F393}' },
  ENTERTAINMENT: { label: '娱乐', color: '#ED8936', icon: '\u{1F3B5}' },
  HOUSING: { label: '居住', color: '#4299E1', icon: '\u{1F3E0}' },
  OTHER: { label: '其他', color: '#718096', icon: '\u{2753}' },
}

const categoryOptions = Object.fromEntries(
  Object.entries(categoryMap).map(([k, v]) => [k, { label: v.label, icon: v.icon }])
)

// Computed helpers
function getCategoryLabel(cat: string): string {
  return categoryMap[cat]?.label || cat
}
function getCategoryColor(cat: string): string {
  return categoryMap[cat]?.color || '#718096'
}
function getCategoryIcon(cat: string): string {
  return categoryMap[cat]?.icon || '?'
}

const stats = computed(() => expenseStore.stats)

// Group expenses by date
const groupedExpenses = computed(() => {
  const groups: Record<string, any[]> = {}
  for (const item of expenseStore.expenses) {
    const key = String(item.expense_date).substring(0, 10)
    if (!groups[key]) groups[key] = []
    groups[key].push(item)
  }
  // Sort keys descending
  return Object.fromEntries(
    Object.entries(groups).sort((a, b) => b[0].localeCompare(a[0]))
  )
})

function getGroupTotal(items: any[]): number {
  return items.reduce((sum, e) => sum + Number(e.amount), 0)
}

function formatDateLabel(dateStr: string): string {
  const d = new Date(dateStr)
  const today = new Date()
  const todayStr = today.toISOString().substring(0, 10)
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)
  const yesterdayStr = yesterday.toISOString().substring(0, 10)

  if (dateStr === todayStr) return '今天'
  if (dateStr === yesterdayStr) return '昨天'
  return `${d.getMonth() + 1}月${d.getDate()}日 ${['日','一','二','三','四','五','六'][d.getDay()]}`
}

// Dialog state
const dialogVisible = ref(false)
const isEditing = ref(false)
const editingId = ref<number | null>(null)
const submitting = ref(false)

const defaultForm = () => ({
  amount: '' as number | '',
  category: 'DINING' as any,
  expense_date: new Date().toISOString().substring(0, 10),
  note: '',
})
const formData = reactive(defaultForm())

function resetForm() {
  Object.assign(formData, defaultForm())
}

function openAddDialog() {
  resetForm()
  isEditing.value = false
  editingId.value = null
  formData.expense_date = new Date().toISOString().substring(0, 10)
  dialogVisible.value = true
}

function openEditDialog(item: any) {
  isEditing.value = true
  editingId.value = item.id
  formData.amount = Number(item.amount)
  formData.category = item.category
  formData.expense_date = item.expense_date.substring(0, 10)
  formData.note = item.note || ''
  dialogVisible.value = true
}

function closeDialog() {
  dialogVisible.value = false
  resetForm()
}

async function handleSubmit() {
  if (!formData.amount || formData.amount <= 0) {
    ElMessage.warning('请输入有效金额')
    return
  }
  if (!formData.category) {
    ElMessage.warning('请选择分类')
    return
  }
  if (!formData.expense_date) {
    ElMessage.warning('请选择日期')
    return
  }

  submitting.value = true
  try {
    if (isEditing.value && editingId.value) {
      await expenseStore.editExpense(editingId.value, { ...formData })
      ElMessage.success('修改成功')
    } else {
      await expenseStore.addExpense({ ...formData })
      ElMessage.success('添加成功')
    }
    closeDialog()
    refreshData()
  } catch (error: any) {
    ElMessage.error(error.message || '操作失败，请重试')
  } finally {
    submitting.value = false
  }
}

async function handleDelete(item: any) {
  try {
    await ElMessageBox.confirm(`确定要删除这条「${item.note || getCategoryLabel(item.category)}」的记录吗？`, '确认删除', {
      confirmButtonText: '删除',
      cancelButtonText: '取消',
      type: 'warning',
    })
    await expenseStore.removeExpense(item.id)
    ElMessage.success('删除成功')
    refreshData()
  } catch {
    // Cancelled
  }
}

async function applyFilters() {
  expenseStore.setFilter('startDate', filterStartDate.value)
  expenseStore.setFilter('endDate', filterEndDate.value)
  await expenseStore.fetchExpenses(1)
}

function resetFilters() {
  filterStartDate.value = ''
  filterEndDate.value = ''
  expenseStore.resetFilters()
  refreshData()
}

async function loadMore() {
  const nextPage = expenseStore.pagination.page + 1
  await expenseStore.fetchExpenses(nextPage)
}

async function refreshData() {
  await Promise.all([
    expenseStore.fetchExpenses(1),
    expenseStore.fetchStats(),
  ])
  nextTick(() => {
    renderCharts()
  })
}

// ECharts refs and rendering
const pieChartRef = ref<HTMLElement>()
const barChartRef = ref<HTMLElement>()
let pieChart: echarts.ECharts | null = null
let barChart: echarts.ECharts | null = null

watch(showCharts, (val) => {
  if (val) {
    nextTick(renderCharts)
  }
})

function renderCharts() {
  // Pie chart
  if (pieChartRef.value) {
    if (!pieChart) {
      pieChart = echarts.init(pieChartRef.value)
    }
    const data = stats.value.byCategory.map(c => ({ name: c.label, value: c.amount }))
    pieChart.setOption({
      tooltip: { trigger: 'item', formatter: '{b}: ¥{c} ({d}%)' },
      legend: { bottom: 0, textStyle: { fontSize: 11 } },
      series: [{
        type: 'pie',
        radius: ['40%', '68%'],
        center: ['50%', '45%'],
        avoidLabelOverlap: false,
        itemStyle: { borderRadius: 8, borderColor: '#fff', borderWidth: 2 },
        label: { show: false },
        emphasis: { label: { show: true, fontSize: 14, fontWeight: 'bold' } },
        data,
      }],
    }, true)
  }

  // Bar chart
  if (barChartRef.value) {
    if (!barChart) {
      barChart = echarts.init(barChartRef.value)
    }
    const trendData = stats.value.dailyTrend.slice(-30)
    barChart.setOption({
      tooltip: { trigger: 'axis' },
      grid: { top: 10, right: 10, bottom: 24, left: 36 },
      xAxis: {
        type: 'category',
        data: trendData.map(d => d.date.substring(5)),
        axisLabel: { fontSize: 10, interval: Math.floor(trendData.length / 7), rotate: 45 },
        axisLine: { lineStyle: { color: '#E2E8F0' } },
      },
      yAxis: {
        type: 'value',
        axisLabel: { fontSize: 10, formatter: (v: number) => `¥${v}` },
        splitLine: { lineStyle: { color: '#F0F0F0', type: 'dashed' } },
      },
      series: [{
        type: 'bar',
        data: trendData.map(d => d.amount),
        itemStyle: {
          borderRadius: [4, 4, 0, 0],
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#4A90D9' },
            { offset: 1, color: '#6BB0F7' },
          ]),
        },
        barMaxWidth: 24,
      }],
    }, true)
  }
}

onMounted(async () => {
  await refreshData()
})

// Handle resize
if (typeof window !== 'undefined') {
  window.addEventListener('resize', () => {
    pieChart?.resize()
    barChart?.resize()
  })
}
</script>

<style scoped>
.expense-dialog :deep(.el-dialog__header) {
  padding: 16px 20px 12px;
  margin-right: 0;
  border-bottom: 1px solid #f0f0f0;
}
.expense-dialog :deep(.el-dialog__title) {
  font-size: 16px;
  font-weight: 600;
  color: #1a202c;
}
.expense-dialog :deep(.el-dialog__body) {
  padding: 16px 20px;
}
.expense-dialog :deep(.el-dialog__footer) {
  padding: 12px 20px 16px;
  border-top: 1px solid #f0f0f0;
}
</style>
