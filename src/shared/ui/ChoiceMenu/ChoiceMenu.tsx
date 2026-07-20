import {
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import styles from './ChoiceMenu.module.css'

export interface ChoiceMenuOption<Value extends string> {
  value: Value
  label: string
  meta?: string
}

interface ChoiceMenuProps<Value extends string> {
  ariaLabel: string
  leading?: ReactNode
  onChange: (value: Value) => void
  options: readonly ChoiceMenuOption<Value>[]
  renderTriggerValue?: (option: ChoiceMenuOption<Value>) => ReactNode
  value: Value
  variant?: 'compact' | 'field'
}

export function ChoiceMenu<Value extends string>({
  ariaLabel,
  leading,
  onChange,
  options,
  renderTriggerValue,
  value,
  variant = 'field',
}: ChoiceMenuProps<Value>) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const optionRefs = useRef(new Map<Value, HTMLButtonElement>())
  const blurFrameRef = useRef<number | null>(null)
  const controlId = useId()
  const panelId = `${controlId}-panel`
  const selectedOption =
    options.find((option) => option.value === value) ?? options[0]

  useEffect(() => {
    if (!open) {
      return
    }

    const focusFrame = requestAnimationFrame(() => {
      optionRefs.current.get(value)?.focus()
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
  }, [open, value])

  useEffect(
    () => () => {
      if (blurFrameRef.current !== null) {
        cancelAnimationFrame(blurFrameRef.current)
      }
    },
    [],
  )

  const closeAndRestoreFocus = () => {
    if (blurFrameRef.current !== null) {
      cancelAnimationFrame(blurFrameRef.current)
      blurFrameRef.current = null
    }

    setOpen(false)
    triggerRef.current?.focus()
  }

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    const container = event.currentTarget

    if (container.contains(event.relatedTarget)) {
      return
    }

    if (blurFrameRef.current !== null) {
      cancelAnimationFrame(blurFrameRef.current)
    }

    blurFrameRef.current = requestAnimationFrame(() => {
      blurFrameRef.current = null

      if (!container.contains(document.activeElement)) {
        setOpen(false)
      }
    })
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (open && event.key === 'Escape') {
      event.preventDefault()
      closeAndRestoreFocus()
    }
  }

  const handleChange = (nextValue: Value) => {
    onChange(nextValue)
    closeAndRestoreFocus()
  }

  const handleOptionKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    optionIndex: number,
  ) => {
    const currentOption = options[optionIndex]

    if (!currentOption) {
      return
    }

    let nextIndex: number | null = null

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (optionIndex + 1) % options.length
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (optionIndex - 1 + options.length) % options.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = options.length - 1
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handleChange(currentOption.value)
      return
    }

    if (nextIndex !== null) {
      event.preventDefault()
      const nextOption = options[nextIndex]

      if (!nextOption) {
        return
      }

      onChange(nextOption.value)
      optionRefs.current.get(nextOption.value)?.focus()
    }
  }

  if (!selectedOption) {
    return null
  }

  return (
    <div
      className={`${styles.root} ${styles[variant]}`}
      ref={containerRef}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      <button
        className={styles.trigger}
        type="button"
        ref={triggerRef}
        aria-controls={panelId}
        aria-expanded={open}
        aria-label={`${ariaLabel}: ${selectedOption.label}`}
        onClick={() => setOpen((current) => !current)}
      >
        {leading && <span className={styles.leading}>{leading}</span>}
        <span className={styles.triggerValue}>
          {renderTriggerValue
            ? renderTriggerValue(selectedOption)
            : selectedOption.label}
        </span>
        <span className={styles.chevron} aria-hidden="true" />
      </button>

      {open && (
        <fieldset className={styles.panel} id={panelId}>
          <legend className="sr-only">{ariaLabel}</legend>
          {options.map((option, optionIndex) => (
            <button
              className={styles.option}
              key={option.value}
              type="button"
              role="radio"
              aria-checked={value === option.value}
              aria-label={option.label}
              ref={(element) => {
                if (element) {
                  optionRefs.current.set(option.value, element)
                } else {
                  optionRefs.current.delete(option.value)
                }
              }}
              onClick={() => handleChange(option.value)}
              onKeyDown={(event) =>
                handleOptionKeyDown(event, optionIndex)
              }
            >
              <span className={styles.optionContent}>
                <span>{option.label}</span>
                {option.meta && (
                  <span className={styles.meta}>{option.meta}</span>
                )}
                <span className={styles.selectionDot} aria-hidden="true" />
              </span>
            </button>
          ))}
        </fieldset>
      )}
    </div>
  )
}
