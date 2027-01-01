import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'
import { useScrolled } from '../../../hooks/useScrolled'
import { AddButton } from '../../ui/AddButton'
import { PageTopBar } from '../../ui/PageTopBar'
import type { SidebarNavKey } from './AppSidebar'
import { HomeSearch } from './HomeSearch'

type Props = {
  activeKey: SidebarNavKey
  onAdd?: () => void
}

/** Smart: the page name, search, and add button above every signed-in page. */
export function SignedInTopBar({ activeKey, onAdd }: Props) {
  const { t } = useTranslation()
  const location = useLocation()
  const scrolled = useScrolled()

  return (
    <PageTopBar
      title={
        activeKey === 'months'
          ? t('home.nav.home')
          : t(`home.sidebar.${activeKey}`)
      }
      scrolled={scrolled}
      // A new key closes the results once one of them is opened.
      search={<HomeSearch key={location.key} />}
      action={<AddButton label={t('home.addTransaction')} onClick={onAdd} />}
    />
  )
}
