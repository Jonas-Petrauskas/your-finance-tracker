import { useTranslation } from 'react-i18next'
import { useScrolled } from '../../../hooks/useScrolled'
import { AddButton } from '../../ui/AddButton'
import { PageTopBar } from '../../ui/PageTopBar'
import { HomeSearch } from './HomeSearch'

type Props = {
  onAdd?: () => void
}

/** Smart: connects Home's title, search, and add button to the top bar. */
export function HomeTopBar({ onAdd }: Props) {
  const { t } = useTranslation()
  const scrolled = useScrolled()

  return (
    <PageTopBar
      title={t('home.nav.home')}
      scrolled={scrolled}
      search={<HomeSearch />}
      action={<AddButton label={t('home.addTransaction')} onClick={onAdd} />}
    />
  )
}
