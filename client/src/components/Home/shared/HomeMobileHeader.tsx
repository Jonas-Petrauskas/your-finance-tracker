import { UserButton } from '@clerk/react'
import { BrandMark } from './BrandMark'
import { HomeCurrencyChip } from './HomeCurrencyChip'

type Props = {
  currency: string
}

export function HomeMobileHeader({ currency }: Props) {
  return (
    <header className="flex items-center gap-2.5 bg-[var(--panel)] px-5 py-[15px] lg:hidden">
      <div className="min-w-0 flex-1">
        <BrandMark />
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <HomeCurrencyChip currency={currency} />
        <UserButton />
      </div>
    </header>
  )
}
