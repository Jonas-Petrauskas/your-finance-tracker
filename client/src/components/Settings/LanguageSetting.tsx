import { useTranslation } from 'react-i18next'
import { useSetLanguage } from '../../hooks/useSetLanguage'
import { SelectMenu } from '../ui/SelectMenu'

type Props = {
  language: string
  year?: number
  month?: number
}

export function LanguageSetting({ language, year, month }: Props) {
  const { t } = useTranslation()
  const { loading, save } = useSetLanguage(year, month)
  const value = 'en'

  return (
    <div className="w-fit text-left">
      <SelectMenu
        label={t('settings.language.label')}
        value={value}
        options={[{ value: 'en', label: t('settings.language.english') }]}
        disabled={loading}
        showCheck={false}
        compact
        onChange={(next) => {
          if (next !== language) void save(next)
        }}
      />
    </div>
  )
}
