import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import type { HomeTile } from '../../../lib/homeTiles'

type Props = {
  tiles: HomeTile[]
}

export function HomeSquares({ tiles }: Props) {
  const { t } = useTranslation()

  return (
    <section className="home-tiles" aria-label={t('home.squares.aria')}>
      {tiles.map((tile) => (
        <Link
          key={tile.key}
          to={tile.to}
          className="home-tile"
        >
          <div className="home-tile-body">
            <p className="home-tile-label">{tile.title}</p>
            <p className="home-tile-name display">{tile.name}</p>
            <p className="home-tile-label">{tile.hint}</p>
          </div>
          {tile.amount ? <p className="home-tile-amount">{tile.amount}</p> : null}
          <svg
            className="home-tile-arrow"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 10h12M11 5l5 5-5 5" />
          </svg>
        </Link>
      ))}
    </section>
  )
}
