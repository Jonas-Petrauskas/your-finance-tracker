import type { Category, Direction } from './types'

export type ItemChipId =
  | 'rent'
  | 'netflix'
  | 'electricity'
  | 'phone'
  | 'salary'
  | 'groceries'
  | 'other'

export type ItemChip = {
  id: ItemChipId
  /** Suggested name stub; empty means leave name for the user to type. */
  name: string
  direction: Direction
  category: Category
}

/** Quick-add chips: fill name + soft direction/category. No UI here. */
export const ITEM_CHIPS: readonly ItemChip[] = [
  { id: 'rent', name: 'Rent', direction: 'EXPENSE', category: 'RENT' },
  {
    id: 'netflix',
    name: 'Netflix',
    direction: 'EXPENSE',
    category: 'SUBSCRIPTION',
  },
  {
    id: 'electricity',
    name: 'Electricity',
    direction: 'EXPENSE',
    category: 'BILL',
  },
  { id: 'phone', name: 'Phone', direction: 'EXPENSE', category: 'BILL' },
  { id: 'salary', name: 'Salary', direction: 'INCOME', category: 'OTHER' },
  {
    id: 'groceries',
    name: 'Groceries',
    direction: 'EXPENSE',
    category: 'OTHER',
  },
  { id: 'other', name: '', direction: 'EXPENSE', category: 'OTHER' },
] as const

export function getItemChip(id: ItemChipId): ItemChip | undefined {
  return ITEM_CHIPS.find((chip) => chip.id === id)
}

export function applyItemChip(chip: ItemChip): {
  name: string
  direction: Direction
  category: Category
} {
  return {
    name: chip.name,
    direction: chip.direction,
    category: chip.category,
  }
}
