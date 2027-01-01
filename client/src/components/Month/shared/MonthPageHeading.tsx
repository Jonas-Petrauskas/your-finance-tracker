import type { ReactNode } from 'react'

type Props = {
  title?: string
  subtitle?: string
  action?: ReactNode
}

/** Under the top bar, which already names the page. */
export function MonthPageHeading({ title, subtitle, action }: Props) {
  return (
    <section className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-3">
      <div className="flex min-w-0 flex-1 flex-col gap-[5px]">
        {title ? (
          <h2 className="display text-[20px] font-bold leading-7 text-[var(--ink)]">
            {title}
          </h2>
        ) : null}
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
