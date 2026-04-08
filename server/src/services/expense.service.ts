import { Op } from 'sequelize'
import dayjs from 'dayjs'
import { Expense } from '../models/index.js'
import { ExpenseCategory, ExpenseStats } from '../types/index.js'

interface CreateExpensePayload {
  amount: number
  category: ExpenseCategory
  expense_date: string
  note?: string
}

interface UpdateExpensePayload {
  amount?: number
  category?: ExpenseCategory
  expense_date?: string
  note?: string
}

export const getExpenses = async (userId: number, params: {
  page?: number
  pageSize?: number
  startDate?: string
  endDate?: string
  category?: string
}) => {
  const page = Number(params.page) || 1
  const pageSize = Math.min(Number(params.pageSize) || 20, 100)
  const where: Record<string, unknown> = { user_id: userId }

  if (params.startDate && params.endDate) {
    where.expense_date = { [Op.between]: [params.startDate, params.endDate] }
  } else if (params.startDate) {
    where.expense_date = { [Op.gte]: params.startDate }
  } else if (params.endDate) {
    where.expense_date = { [Op.lte]: params.endDate }
  }

  if (params.category) {
    where.category = params.category
  }

  const { count, rows } = await Expense.findAndCountAll({
    where,
    order: [['expense_date', 'DESC'], ['created_at', 'DESC']],
    limit: pageSize,
    offset: (page - 1) * pageSize,
  })

  return {
    list: rows,
    pagination: {
      page,
      pageSize,
      total: count,
      totalPages: Math.ceil(count / pageSize),
    },
  }
}

export const getExpenseById = async (userId: number, id: number) => {
  const expense = await Expense.findOne({ where: { id, user_id: userId } })
  if (!expense) {
    throw Object.assign(new Error('开支记录不存在'), { statusCode: 404, code: 'NOT_FOUND' })
  }
  return expense
}

export const createExpense = async (userId: number, payload: CreateExpensePayload) => {
  return await Expense.create({
    user_id: userId,
    amount: payload.amount,
    category: payload.category,
    expense_date: payload.expense_date,
    note: payload.note || '',
  })
}

export const updateExpense = async (userId: number, id: number, payload: UpdateExpensePayload) => {
  const expense = await getExpenseById(userId, id)
  return await expense.update(payload)
}

export const deleteExpense = async (userId: number, id: number) => {
  const expense = await getExpenseById(userId, id)
  await expense.destroy()
  return { success: true }
}

export const getExpenseStats = async (userId: number, year: number, month: number): Promise<ExpenseStats> => {
  const startDate = dayjs().year(year).month(month - 1).startOf('month').format('YYYY-MM-DD')
  const endDate = dayjs().year(year).month(month - 1).endOf('month').format('YYYY-MM-DD')

  // Total for the month
  const expenses = await Expense.findAll({
    where: {
      user_id: userId,
      expense_date: { [Op.between]: [startDate, endDate] },
    },
    raw: true,
  })

  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0)

  // By category
  const byCategoryMap: Record<string, { category: ExpenseCategory; label: string; amount: number; count: number }> = {}
  Object.values(ExpenseCategory).forEach(cat => {
    byCategoryMap[cat] = {
      category: cat,
      label: '',
      amount: 0,
      count: 0,
    }
  })

  // Import labels dynamically to avoid circular dependency
  const { CATEGORY_LABELS } = await import('../types/index.js')

  expenses.forEach(e => {
    const key = e.category as ExpenseCategory
    if (!byCategoryMap[key]) {
      byCategoryMap[key] = { category: key, label: '', amount: 0, count: 0 }
    }
    byCategoryMap[key].amount += Number(e.amount)
    byCategoryMap[key].count++
    byCategoryMap[key].label = CATEGORY_LABELS[key]
  })

  // Daily trend (last 30 days)
  const thirtyDaysAgo = dayjs().subtract(30, 'day').format('YYYY-MM-DD')
  const dailyExpenses = await Expense.findAll({
    where: {
      user_id: userId,
      expense_date: { [Op.gte]: thirtyDaysAgo },
    },
    attributes: [
      [Expense.sequelize!.fn('DATE_FORMAT', Expense.sequelize!.col('expense_date'), '%Y-%m-%d'), 'date'],
      [Expense.sequelize!.fn('SUM', Expense.sequelize!.col('amount')), 'amount'],
    ],
    group: [Expense.sequelize!.fn('DATE_FORMAT', Expense.sequelize!.col('expense_date'), '%Y-%m-%d')],
    order: [[Expense.sequelize!.literal('date'), 'ASC']],
    raw: true,
  }) as unknown as { date: string; amount: string }[]

  const dailyTrend = dailyExpenses.map(d => ({
    date: d.date,
    amount: parseFloat(d.amount || '0'),
  }))

  return {
    total,
    byCategory: Object.values(byCategoryMap).filter(c => c.amount > 0),
    dailyTrend,
  }
}
