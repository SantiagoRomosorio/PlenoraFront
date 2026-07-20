import { useTranslation } from 'react-i18next'
import { changeLanguage } from '@/app/i18n/i18n'
import {
  languageOptions,
  type SupportedLanguage,
} from '@/app/i18n/languages'
import {
  ChoiceMenu,
  type ChoiceMenuOption,
} from '@/shared/ui/ChoiceMenu/ChoiceMenu'
import { GlobeIcon } from '@/shared/ui/icons'

interface LanguageMenuProps {
  language: SupportedLanguage
}

export function LanguageMenu({ language }: LanguageMenuProps) {
  const { t } = useTranslation()
  const options: ChoiceMenuOption<SupportedLanguage>[] = languageOptions.map(
    (option) => ({
      value: option.code,
      label: t(option.labelKey),
      meta: option.shortLabel,
    }),
  )

  return (
    <ChoiceMenu
      ariaLabel={t('common.language')}
      leading={<GlobeIcon />}
      options={options}
      value={language}
      variant="compact"
      onChange={(nextLanguage) => void changeLanguage(nextLanguage)}
      renderTriggerValue={(option) => option.meta ?? option.label}
    />
  )
}
