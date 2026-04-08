import { Request, Response, NextFunction } from 'express'

export interface AppError extends Error {
  code?: number
  statusCode?: number
}

export const errorHandler = (err: AppError, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[Error]', err)

  const statusCode = err.statusCode || err.code ? 500 : 500
  const errorCode = err.code || statusCode

  res.status(statusCode).json({
    code: errorCode,
    message: err.message || '服务器内部错误',
  })
}

export const notFoundHandler = (req: Request, res: Response) => {
  res.status(404).json({ code: 404, message: `接口 ${req.method} ${req.path} 不存在` })
}
