import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { HomeSearch } from './HomeSearch'
import { PlusIcon } from './navIcons'

type Props = {
  onAdd?: () => void
}

/** Home only: title, search, and the add button in one row. */
export function HomeTopBar({ onAdd }: Props) {
  const { t } = useTranslation()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`home-bar${scrolled ? ' is-scrolled' : ''}`}>
      <h1 className="home-bar-title display">{t('home.nav.home')}</h1>
      <HomeSearch />
      <button
        type="button"
        onClick={onAdd}
        disabled={!onAdd}
        className="add-button home-bar-add"
      >
        <PlusIcon className="add-button-icon" />
        {t('home.addTransaction')}
      </button>
    </header>
  )
}
