import type { ReactNode } from 'react'

type Props = {
  title: string
  subtitle: string
  action?: ReactNode
}

export function MonthPageHeading({ title, subtitle, action }: Props) {
  return (
    <section className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-3">
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <h1 className="display text-[37px] font-bold leading-[41px] tracking-[-0.03em] text-[var(--ink)] lg:text-[48px] lg:leading-[53px]">
          {title}
        </h1>
        <p className="text-[13px] leading-[18px] text-[var(--muted)] lg:text-[15px] lg:leading-[21px]">
          {subtitle}
        </p>
      </div>
      {action}
    </section>
  )
}
