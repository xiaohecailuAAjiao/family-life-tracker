import { Router } from 'express'
import { authMiddleware, AuthRequest } from '../middlewares/auth.js'
import * as expenseService from '../services/expense.service.js'

const router = Router()
router.use(authMiddleware)

// GET /api/expenses - List expenses with pagination and filters
router.get('/', async (req: AuthRequest, res, next) => {
  try {
    const result = await expenseService.getExpenses(req.user!.id, req.query as any)
    res.json({ code: 0, data: result })
  } catch (error) {
    next(error)
  }
})

// GET /api/expenses/stats - Get expense statistics
router.get('/stats', async (req: AuthRequest, res, next) => {
  try {
    const year = parseInt(req.query.year as string) || new Date().getFullYear()
    const month = parseInt(req.query.month as string) || (new Date().getMonth() + 1)
    const stats = await expenseService.getExpenseStats(req.user!.id, year, month)
    res.json({ code: 0, data: stats })
  } catch (error) {
    next(error)
  }
})

// POST /api/expenses - Create expense
router.post('/', async (req: AuthRequest, res, next) => {
  try {
    const { amount, category, expense_date, note } = req.body
    if (!amount || !category || !expense_date) {
      return res.status(400).json({ code: 400, message: '金额、分类和日期为必填项' })
    }
    const expense = await expenseService.createExpense(req.user!.id, { amount, category, expense_date, note })
    res.json({ code: 0, data: expense })
  } catch (error) {
    next(error)
  }
})

// PUT /api/expenses/:id - Update expense
router.put('/:id', async (req: AuthRequest, res, next) => {
  try {
    const id = parseInt(req.params.id)
    if (isNaN(id)) {
      return res.status(400).json({ code: 400, message: '无效的记录ID' })
    }
    const expense = await expenseService.updateExpense(req.user!.id, id, req.body)
    res.json({ code: 0, data: expense })
  } catch (error) {
    next(error)
  }
})

// DELETE /api/expenses/:id - Delete expense
router.delete('/:id', async (req: AuthRequest, res, next) => {
  try {
    const id = parseInt(req.params.id)
    if (isNaN(id)) {
      return res.status(400).json({ code: 400, message: '无效的记录ID' })
    }
    const result = await expenseService.deleteExpense(req.user!.id, id)
    res.json({ code: 0, data: result })
  } catch (error) {
    next(error)
  }
})

export default router
