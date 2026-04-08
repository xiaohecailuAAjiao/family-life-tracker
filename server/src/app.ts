import express from 'express'
import cors from 'cors'
import { errorHandler, notFoundHandler } from './middlewares/errorHandler.js'

const app = express()

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

import apiRoutes from './routes/index.js'

// Mount API routes
app.use('/api', apiRoutes)

// Error handling
app.use(notFoundHandler)
app.use(errorHandler)

export default app
