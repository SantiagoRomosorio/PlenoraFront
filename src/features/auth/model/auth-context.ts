import { createContext } from 'react'
import type {
  AuthenticatedUser,
  AuthStatus,
  LoginInput,
} from './auth-types'

export interface AuthContextValue {
  status: AuthStatus
  user: AuthenticatedUser | null
  accessToken: string | null
  signIn: (input: LoginInput) => Promise<AuthenticatedUser>
  signOut: () => void
  retrySession: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)
