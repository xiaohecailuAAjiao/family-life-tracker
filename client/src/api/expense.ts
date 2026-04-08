import request from './request.ts'

export type ExpenseCategory = 'DINING' | 'TRANSPORT' | 'SHOPPING' | 'MEDICAL' | 'EDUCATION' | 'ENTERTAINMENT' | 'HOUSING' | 'OTHER'

export interface Expense {
  id: number
  user_id: number
  amount: number
  category: ExpenseCategory
  expense_date: string
  note: string
  created_at: string
  updated_at: string
}

export interface ExpenseListParams {
  page?: number
  pageSize?: number
  startDate?: string
  endDate?: string
  category?: string
}

export interface Pagination {
  page: number
  pageSize: number
  total: number
  totalPages: number
}

export interface ExpenseListResult {
  list: Expense[]
  pagination: Pagination
}

export interface CategoryStat {
  category: ExpenseCategory
  label: string
  amount: number
  count: number
}

export interface DailyTrend {
  date: string
  amount: number
}

export interface ExpenseStats {
  total: number
  byCategory: CategoryStat[]
  dailyTrend: DailyTrend[]
}

// CRUD operations
export function getExpenseList(params?: ExpenseListParams) {
  return request.get<ExpenseListResult>('/expenses', { params })
}

export function getExpenseStats(year?: number, month?: number) {
  return request.get<ExpenseStats>('/expenses/stats', { params: { year, month } })
}

export function createExpense(data: Partial<Expense>) {
  return request.post<Expense>('/expenses', data)
}

export function updateExpense(id: number, data: Partial<Expense>) {
  return request.put<Expense>(`/expenses/${id}`, data)
}

export function deleteExpense(id: number) {
  return request.delete(`/expenses/${id}`)
}
