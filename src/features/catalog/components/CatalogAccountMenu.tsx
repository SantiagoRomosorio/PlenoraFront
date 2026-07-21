import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from 'react'
import { useTranslation } from 'react-i18next'
import { LogOutIcon, SettingsIcon } from '@/shared/ui/icons'
import styles from './CatalogAccountMenu.module.css'

interface CatalogAccountMenuProps {
  userName: string
  onSignOut: () => void
}

const closeDelayMilliseconds = 160

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toLocaleUpperCase())
    .join('')
}

export function CatalogAccountMenu({
  userName,
  onSignOut,
}: CatalogAccountMenuProps) {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeTimerRef = useRef<number | null>(null)
  const openedByHoverRef = useRef(false)
  const menuId = `${useId()}-account-menu`
  const settingsHintId = `${menuId}-settings-hint`

  const cancelScheduledClose = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }, [])

  const closeMenu = useCallback(
    (restoreFocus = false) => {
      cancelScheduledClose()
      openedByHoverRef.current = false
      setOpen(false)

      if (restoreFocus) {
        requestAnimationFrame(() => triggerRef.current?.focus())
      }
    },
    [cancelScheduledClose],
  )

  useEffect(() => {
    if (!open) {
      return
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !rootRef.current?.contains(event.target)
      ) {
        closeMenu()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)

    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [closeMenu, open])

  useEffect(
    () => () => {
      cancelScheduledClose()
    },
    [cancelScheduledClose],
  )

  const handleMouseEnter = () => {
    cancelScheduledClose()

    if (!open) {
      openedByHoverRef.current = true
      setOpen(true)
    }
  }

  const handleMouseLeave = () => {
    cancelScheduledClose()
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null

      if (
        openedByHoverRef.current &&
        !rootRef.current?.contains(document.activeElement)
      ) {
        closeMenu()
      }
    }, closeDelayMilliseconds)
  }

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (
      event.relatedTarget instanceof Node &&
      event.currentTarget.contains(event.relatedTarget)
    ) {
      return
    }

    closeMenu()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (open && event.key === 'Escape') {
      event.preventDefault()
      closeMenu(true)
    }
  }

  const handleTriggerClick = () => {
    cancelScheduledClose()

    if (openedByHoverRef.current) {
      openedByHoverRef.current = false
      return
    }

    setOpen((current) => !current)
  }

  const handleSignOut = () => {
    closeMenu()
    onSignOut()
  }

  return (
    <div
      className={styles.root}
      ref={rootRef}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        className={styles.trigger}
        type="button"
        ref={triggerRef}
        aria-controls={menuId}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={t('catalog.accountMenuLabel', { name: userName })}
        onClick={handleTriggerClick}
      >
        <span className={styles.greeting}>
          {t('catalog.greeting', { name: userName })}
        </span>
        <span className={styles.avatar} aria-hidden="true">
          {getInitials(userName)}
        </span>
        <span className={styles.chevron} aria-hidden="true" />
      </button>

      {open && (
        <div
          className={styles.panel}
          id={menuId}
          role="group"
          aria-label={t('catalog.accountActions')}
        >
          <button
            className={styles.action}
            type="button"
            aria-describedby={settingsHintId}
            disabled
          >
            <SettingsIcon className={styles.actionIcon} />
            <span>{t('catalog.settings')}</span>
            <span className={styles.pending} id={settingsHintId}>
              {t('catalog.settingsPending')}
            </span>
          </button>
          <button
            className={`${styles.action} ${styles.signOutAction}`}
            type="button"
            onClick={handleSignOut}
          >
            <LogOutIcon className={styles.actionIcon} />
            <span>{t('common.signOut')}</span>
          </button>
        </div>
      )}
    </div>
  )
}
