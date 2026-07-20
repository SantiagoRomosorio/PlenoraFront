export interface LoginInput {
  email: string
  password: string
}

export interface AuthTokenResponse {
  accessToken: string
  tokenType: string
  expiresInMinutes: number
}

export type UserRole = 'CUSTOMER' | 'ADMIN'

export interface AuthenticatedUser {
  id: string
  email: string
  fullName: string
  roles: UserRole[]
  active: boolean
  createdAt: string
}

export interface SessionCredential {
  accessToken: string
  tokenType: string
  expiresAt: number
}

export type AuthStatus =
  | 'anonymous'
  | 'loading'
  | 'authenticated'
  | 'unavailable'
