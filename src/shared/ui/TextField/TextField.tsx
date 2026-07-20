import { useId } from 'react'
import type { InputHTMLAttributes, ReactNode } from 'react'
import styles from './TextField.module.css'

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string | undefined
  label: string
  trailing?: ReactNode
}

export function TextField({
  error,
  id,
  label,
  trailing,
  className = '',
  ...props
}: TextFieldProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const errorId = `${inputId}-error`

  return (
    <div className={`${styles.field} ${className}`}>
      <label className={styles.label} htmlFor={inputId}>
        {label}
      </label>
      <div className={`${styles.inputShell} ${error ? styles.invalid : ''}`}>
        <input
          className={styles.input}
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          {...props}
        />
        {trailing && <div className={styles.trailing}>{trailing}</div>}
      </div>
      <div className={styles.errorSlot}>
        {error && (
          <p className={styles.error} id={errorId}>
            {error}
          </p>
        )}
      </div>
    </div>
  )
}
