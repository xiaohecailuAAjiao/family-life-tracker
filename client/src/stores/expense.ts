import { defineStore } from 'pinia'
import { ref } from 'vue'
import * as expenseApi from '../api/expense.ts'

export const useExpenseStore = defineStore('expense', () => {
  const expenses = ref<any[]>([])
  const pagination = ref({
    page: 1,
    pageSize: 20,
    total: 0,
    totalPages: 0,
  })
  const stats = ref<any>({
    total: 0,
    byCategory: [],
    dailyTrend: [],
  })
  const loading = ref(false)

  // Filters
  const filters = ref({
    startDate: '',
    endDate: '',
    category: '' as string | undefined,
  })

  async function fetchExpenses(page = 1) {
    loading.value = true
    try {
      const params: any = { page, pageSize: pagination.value.pageSize }
      if (filters.value.startDate) params.startDate = filters.value.startDate
      if (filters.value.endDate) params.endDate = filters.value.endDate
      if (filters.value.category) params.category = filters.value.category

      const res: any = await expenseApi.getExpenseList(params)
      if (res.code === 0) {
        expenses.value = res.data.list
        pagination.value = res.data.pagination
      }
    } catch (error) {
      console.error('获取开支列表失败:', error)
    } finally {
      loading.value = false
    }
  }

  async function fetchStats(year?: number, month?: number) {
    try {
      const res: any = await expenseApi.getExpenseStats(year, month)
      if (res.code === 0) {
        stats.value = res.data
      }
    } catch (error) {
      console.error('获取统计数据失败:', error)
    }
  }

  async function addExpense(data: any) {
    const res: any = await expenseApi.createExpense(data)
    if (res.code === 0) {
      return res.data
    }
    throw new Error(res.message || '添加失败')
  }

  async function editExpense(id: number, data: any) {
    const res: any = await expenseApi.updateExpense(id, data)
    if (res.code === 0) {
      return res.data
    }
    throw new Error(res.message || '编辑失败')
  }

  async function removeExpense(id: number) {
    const res: any = await expenseApi.deleteExpense(id)
    if (res.code === 0) {
      return res.data
    }
    throw new Error(res.message || '删除失败')
  }

  function setFilter(key: keyof typeof filters.value, value: any) {
    filters.value[key] = value
  }

  function resetFilters() {
    filters.value = {
      startDate: '',
      endDate: '',
      category: '',
    }
  }

  return {
    expenses,
    pagination,
    stats,
    loading,
    filters,
    fetchExpenses,
    fetchStats,
    addExpense,
    editExpense,
    removeExpense,
    setFilter,
    resetFilters,
  }
})
