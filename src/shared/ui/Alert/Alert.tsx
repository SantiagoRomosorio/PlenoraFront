import type { ReactNode } from 'react'
import styles from './Alert.module.css'

interface AlertProps {
  children: ReactNode
  tone?: 'danger' | 'info'
}

export function Alert({ children, tone = 'danger' }: AlertProps) {
  return (
    <div className={`${styles.alert} ${styles[tone]}`} role={tone === 'danger' ? 'alert' : 'status'}>
      <span className={styles.dot} aria-hidden="true" />
      <span>{children}</span>
    </div>
  )
}
