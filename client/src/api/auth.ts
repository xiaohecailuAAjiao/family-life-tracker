import request from './request.ts'

export interface LoginParams {
  username: string
  password: string
}

export interface UserInfo {
  id: number
  username: string
  nickname: string
  avatar: string
}

export interface LoginResult {
  token: string
  user: UserInfo
}

export function login(data: LoginParams) {
  return request.post<LoginResult>('/auth/login', data)
}

export function getCurrentUser() {
  return request.get<UserInfo>('/auth/me')
}
