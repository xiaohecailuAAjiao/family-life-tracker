import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { User } from '../models/index.js'
import { config } from '../config/index.js'

export interface LoginPayload {
  username: string
  password: string
}

export const login = async (payload: LoginPayload) => {
  const user = await User.findOne({ where: { username: payload.username } })

  if (!user) {
    throw Object.assign(new Error('用户名或密码错误'), { statusCode: 401, code: 'AUTH_FAILED' })
  }

  const isPasswordValid = await bcrypt.compare(payload.password, user.password)
  if (!isPasswordValid) {
    throw Object.assign(new Error('用户名或密码错误'), { statusCode: 401, code: 'AUTH_FAILED' })
  }

  const secret: jwt.Secret = config.jwt.secret
  const expiresIn: jwt.SignOptions['expiresIn'] = config.jwt.expiresIn as jwt.SignOptions['expiresIn']
  const token = jwt.sign(
    { id: user.id, username: user.username },
    secret,
    { expiresIn }
  )

  return {
    token,
    user: user.toJSON(),
  }
}

export const getCurrentUser = async (userId: number) => {
  const user = await User.findByPk(userId)
  if (!user) {
    throw Object.assign(new Error('用户不存在'), { statusCode: 404, code: 'USER_NOT_FOUND' })
  }
  return user.toJSON()
}
