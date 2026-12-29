import { useTranslation } from 'react-i18next'
import { useSaveSetting } from '../../hooks/useSaveSetting'
import { SelectMenu } from '../ui/SelectMenu'

type Props = {
  language: string
  year?: number
  month?: number
}

export function LanguageSetting({ language, year, month }: Props) {
  const { t } = useTranslation()
  const { loading, save } = useSaveSetting('language', year, month)

  return (
    <div className="w-fit text-left">
      <SelectMenu
        label={t('settings.language.label')}
        value="en"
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
