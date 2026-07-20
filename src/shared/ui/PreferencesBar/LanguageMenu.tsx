import {
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from 'react'
import { useTranslation } from 'react-i18next'
import { changeLanguage } from '@/app/i18n/i18n'
import {
  languageOptions,
  type SupportedLanguage,
} from '@/app/i18n/languages'
import { GlobeIcon } from '@/shared/ui/icons'
import styles from './PreferencesBar.module.css'

interface LanguageMenuProps {
  language: SupportedLanguage
}

export function LanguageMenu({ language }: LanguageMenuProps) {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const optionRefs = useRef<Record<SupportedLanguage, HTMLInputElement | null>>({
    en: null,
    es: null,
  })
  const panelId = useId()
  const selectedOption = languageOptions.find(
    (option) => option.code === language,
  )
  const languageLabel = t('common.language')
  const selectedLabel = selectedOption
    ? t(selectedOption.labelKey)
    : language.toUpperCase()

  useEffect(() => {
    if (!open) {
      return
    }

    const focusFrame = requestAnimationFrame(() => {
      optionRefs.current[language]?.focus()
    })
    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !containerRef.current?.contains(event.target)
      ) {
        setOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)

    return () => {
      cancelAnimationFrame(focusFrame)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [language, open])

  const closeAndRestoreFocus = () => {
    setOpen(false)
    triggerRef.current?.focus()
  }

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setOpen(false)
    }
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (open && event.key === 'Escape') {
      event.preventDefault()
      closeAndRestoreFocus()
    }
  }

  const handleLanguageChange = (nextLanguage: SupportedLanguage) => {
    void changeLanguage(nextLanguage)
    closeAndRestoreFocus()
  }

  return (
    <div
      className={styles.languageMenu}
      ref={containerRef}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      <button
        className={styles.languageTrigger}
        type="button"
        ref={triggerRef}
        aria-controls={panelId}
        aria-expanded={open}
        aria-label={`${languageLabel}: ${selectedLabel}`}
        onClick={() => setOpen((current) => !current)}
      >
        <GlobeIcon className={styles.icon} />
        <span>{selectedOption?.shortLabel ?? language.toUpperCase()}</span>
        <span className={styles.chevron} aria-hidden="true" />
      </button>

      {open && (
        <fieldset className={styles.languagePanel} id={panelId}>
          <legend className="sr-only">{languageLabel}</legend>
          {languageOptions.map((option) => (
            <label className={styles.languageOption} key={option.code}>
              <input
                className={styles.languageInput}
                type="radio"
                name="language"
                value={option.code}
                checked={language === option.code}
                aria-label={t(option.labelKey)}
                ref={(element) => {
                  optionRefs.current[option.code] = element
                }}
                onChange={() => handleLanguageChange(option.code)}
              />
              <span className={styles.languageOptionContent}>
                <span>{t(option.labelKey)}</span>
                <span className={styles.languageCode}>{option.shortLabel}</span>
                <span className={styles.selectionDot} aria-hidden="true" />
              </span>
            </label>
          ))}
        </fieldset>
      )}
    </div>
  )
}
