import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useHomeSearch } from '../../../hooks/useHomeSearch'
import { SearchBox } from '../../ui/SearchBox'
import { SearchResults } from '../../ui/SearchResults'

/** Smart: loads the search data and hands it to the search box. */
export function HomeSearch() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const [used, setUsed] = useState(false)
  const [query, setQuery] = useState('')
  const { groups, loading, error, retry } = useHomeSearch(query, used)

  return (
    <SearchBox
      open={open}
      query={query}
      placeholder={t('home.search.label')}
      label={t('home.search.aria')}
      openLabel={t('home.search.open')}
      closeLabel={t('home.search.close')}
      onFocus={() => setUsed(true)}
      onOpen={() => {
        setUsed(true)
        setOpen(true)
      }}
      onClose={() => {
        setOpen(false)
        setQuery('')
      }}
      onQuery={setQuery}
    >
      <SearchResults
        query={query}
        groups={groups}
        loading={loading}
        error={error}
        emptyMessage={t(query.trim() ? 'home.search.none' : 'home.search.start')}
        onRetry={retry}
      />
    </SearchBox>
  )
}
