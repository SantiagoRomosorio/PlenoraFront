import { z } from 'zod'

export const loginValidationKeys = {
  emailRequired: 'login.errors.emailRequired',
  emailInvalid: 'login.errors.emailInvalid',
  passwordRequired: 'login.errors.passwordRequired',
} as const

export type LoginValidationKey =
  (typeof loginValidationKeys)[keyof typeof loginValidationKeys]

export function isLoginValidationKey(
  value: string | undefined,
): value is LoginValidationKey {
  return Object.values(loginValidationKeys).some((key) => key === value)
}

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, loginValidationKeys.emailRequired)
    .email(loginValidationKeys.emailInvalid),
  password: z.string().min(1, loginValidationKeys.passwordRequired),
})

export type LoginFormValues = z.infer<typeof loginSchema>
