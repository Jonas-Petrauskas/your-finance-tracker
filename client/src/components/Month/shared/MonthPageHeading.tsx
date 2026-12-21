import type { ReactNode } from 'react'

type Props = {
  title: string
  subtitle?: string
  action?: ReactNode
}

export function MonthPageHeading({ title, subtitle, action }: Props) {
  return (
    <section className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-3">
      <div className="flex min-w-0 flex-1 flex-col gap-[5px]">
        <h1 className="display text-[28px] font-bold leading-8 text-[var(--ink)] lg:text-[36px] lg:leading-10">
          {title}
        </h1>
        {subtitle ? (
          <p className="text-[13px] leading-[18px] text-[var(--muted)] lg:text-[15px] lg:leading-[21px]">
            {subtitle}
          </p>
        ) : null}
      </div>
      {action}
    </section>
  )
}
