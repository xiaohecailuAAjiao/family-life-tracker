import { Router } from 'express'
import { login, getCurrentUser } from '../services/auth.service.js'
import { authMiddleware } from '../middlewares/auth.js'

const router = Router()

// POST /api/auth/login - Login
router.post('/login', async (req, res, next) => {
  try {
    const { username, password } = req.body

    if (!username || !password) {
      return res.status(400).json({ code: 400, message: '请输入用户名和密码' })
    }

    const result = await login({ username, password })
    res.json({ code: 0, data: result })
  } catch (error) {
    next(error)
  }
})

// GET /api/auth/me - Get current user info
router.get('/me', authMiddleware, async (req: any, res, next) => {
  try {
    const user = await getCurrentUser(req.user.id)
    res.json({ code: 0, data: user })
  } catch (error) {
    next(error)
  }
})

export default router
