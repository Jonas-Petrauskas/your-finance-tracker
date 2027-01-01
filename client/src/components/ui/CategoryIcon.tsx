import type { CSSProperties } from 'react'
import type { Category } from '../../lib/types'

const ICONS: Record<Category, { color: string; path: string }> = {
  FOOD: {
    color: '#f0a95b',
    path: 'M7 3v7M4.5 3v4.5a2.5 2.5 0 0 0 5 0V3M7 10v11M17 21v-7h-3V8c0-3 1.5-5 3-5z',
  },
  SHOPPING: {
    color: '#d596e0',
    path: 'M5 8h14l-1 12H6zM9 8V7a3 3 0 0 1 6 0v1',
  },
  TRANSPORT: {
    color: '#e6cf62',
    path: 'M6 16V6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v10zM6 10h12M9 13.5h.01M15 13.5h.01M8.5 16 6.5 20M15.5 16l2 4',
  },
  HOME: {
    color: '#c9b184',
    path: 'M4 11l8-7 8 7M6 9.500V20h12V9.500M10 20v-6h4v6',
  },
  BILL: {
    color: '#83c9b4',
    path: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9.5 8h5M9.5 12h5',
  },
  ENTERTAINMENT: {
    color: '#f3b35f',
    path: 'M4 7h16v3.500a1.5 1.5 0 0 0 0 3V17H4v-3.500a1.5 1.5 0 0 0 0-3zM14 7v10',
  },
  CAR: {
    color: '#86b4e6',
    path: 'M4 17v-5l2-5.500h12L20 12v5zM4 12h16M6 17v2M18 17v2M7.5 14.500h.01M16.5 14.500h.01',
  },
  TRAVEL: {
    color: '#f08fb4',
    path: 'M21 4 3 11l6 3 3 6zM9 14l5-5',
  },
  FAMILY: {
    color: '#8fc0ee',
    path: 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 21c0-4 3-6.5 7.5-6.500s7.5 2.5 7.5 6.5',
  },
  HEALTH: {
    color: '#ec8a8f',
    path: 'M4 8h16v12H4zM9 8V5h6v3M12 11v6M9 14h6',
  },
  EDUCATION: {
    color: '#8aa9e0',
    path: 'M2.5 9.5 12 5l9.5 4.500L12 14zM6.5 11.500V16c3 2.5 8 2.5 11 0v-4.500M21.5 9.500V15',
  },
  GROCERIES: {
    color: '#e0a06c',
    path: 'M3 4h2.500L8 15h10l2-8H6.300M9 19.500h.01M17 19.500h.01',
  },
  GIFTS: {
    color: '#7fcf9b',
    path: 'M4 8h16v4H4zM5.5 12v8h13v-8M12 8v12M12 8C9 8 7.5 6.8 7.5 5.3 7.5 3.5 11 3 12 8c1-5 4.5-4.5 4.5-2.700C16.5 6.8 15 8 12 8z',
  },
  SPORT: {
    color: '#7fd0cb',
    path: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 8.500l3.5 2.5-1.3 4H9.800l-1.3-4zM12 3v5.500M20.5 9.500l-5 1.500M17.5 19l-3.3-4M6.5 19l3.3-4M3.5 9.500l5 1.5',
  },
  BEAUTY: {
    color: '#b79bf0',
    path: 'M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM12 10c-3-2.5-2.5-6 0-7 2.5 1 3 4.5 0 7zM12 14c-3 2.5-2.5 6 0 7 2.5-1 3-4.5 0-7zM10 12c-2.5 3-6 2.5-7 0 1-2.5 4.5-3 7 0zM14 12c2.5 3 6 2.5 7 0-1-2.5-4.5-3-7 0z',
  },
  WORK: {
    color: '#a9afc4',
    path: 'M4 8h16v11H4zM9 8V5h6v3M4 13h16',
  },
  SUBSCRIPTION: {
    color: '#c295dc',
    path: 'M5 12a7 7 0 0 1 12-5l2 2M19 4v5h-5M19 12a7 7 0 0 1-12 5l-2-2M5 20v-5h5',
  },
  DONATIONS: {
    color: '#ee8672',
    path: 'M12 20S4 15 4 9.500A4 4 0 0 1 12 8a4 4 0 0 1 8 1.500C20 15 12 20 12 20z',
  },
  SALARY: {
    color: '#7fcf9b',
    path: 'M3 7h18v11H3zM12 15a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM6 12.500h.01M18 12.500h.01',
  },
  BUSINESS: {
    color: '#f0a95b',
    path: 'M4 20h16M6 20V5h8v15M14 10h4v10M9 9h2M9 13h2',
  },
  EXTRA_INCOME: {
    color: '#a8d672',
    path: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 8v8M8 12h8',
  },
  LOAN: {
    color: '#ec8a8f',
    path: 'M4 9l8-5 8 5zM6 9v8M12 9v8M18 9v8M4 20h16',
  },
  PARENTAL_LEAVE: {
    color: '#f08fb4',
    path: 'M4 11h13a6.5 6.5 0 0 1-13 0zM10.5 11V4.500A6.5 6.5 0 0 1 17 11M17 11l1.5-4H21M7.5 20.500h.01M14 20.500h.01',
  },
  INSURANCE: {
    color: '#86b4e6',
    path: 'M12 3l8 3v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6zM8.5 12l2.5 2.5 4.5-5',
  },
  RECONCILIATION: {
    color: '#b3bbb0',
    path: 'M12 4v16M8 20h8M5 7h14M5 7l-2.5 6h5zM19 7l-2.5 6h5z',
  },
  OTHER: {
    color: '#b3bbb0',
    path: 'M6 12h.01M12 12h.01M18 12h.01',
  },
}

/** A category's line icon on a soft round fill of its own color. */
export function CategoryIcon({ category }: { category: Category }) {
  const { color, path } = ICONS[category]
  return (
    <span
      className="category-icon"
      style={{ '--category': color } as CSSProperties}
      aria-hidden
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={category === 'OTHER' ? 3 : 1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={path} />
      </svg>
    </span>
  )
}
