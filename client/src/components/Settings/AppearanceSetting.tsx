import { useTranslation } from 'react-i18next'
import { useSaveSetting } from '../../hooks/useSaveSetting'
import { isAppearance } from '../../lib/appearance'
import { SelectMenu } from '../ui/SelectMenu'

type Props = {
  appearance: string
  year?: number
  month?: number
}

export function AppearanceSetting({ appearance, year, month }: Props) {
  const { t } = useTranslation()
  const { loading, save } = useSaveSetting('appearance', year, month)
  const value = isAppearance(appearance) ? appearance : 'dark'

  return (
    <div className="w-fit text-left">
      <SelectMenu
        label={t('settings.appearance.label')}
        value={value}
        options={[
          { value: 'dark', label: t('settings.appearance.dark') },
          { value: 'light', label: t('settings.appearance.light') },
          { value: 'system', label: t('settings.appearance.system') },
        ]}
        disabled={loading}
        showCheck={false}
        compact
        onChange={(next) => {
          if (next !== appearance) void save(next)
        }}
      />
    </div>
  )
}
