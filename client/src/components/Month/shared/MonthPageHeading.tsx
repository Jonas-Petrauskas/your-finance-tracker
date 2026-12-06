import type { ReactNode } from 'react'

type Props = {
  eyebrow: string
  title: string
  subtitle: string
  action?: ReactNode
}

export function MonthPageHeading({ eyebrow, title, subtitle, action }: Props) {
  return (
    <section className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-3">
      <div className="flex min-w-0 flex-1 flex-col gap-[5px]">
        <p className="text-[10px] font-bold tracking-[1.2px] text-[#526054]">
          {eyebrow}
        </p>
        <h1 className="display text-[37px] font-bold leading-[41px] tracking-[-1.4px] text-[#202a20] lg:text-[48px] lg:leading-[53px] lg:tracking-[-1.8px]">
          {title}
        </h1>
        <p className="text-[13px] leading-[18px] text-[#526054] lg:text-[15px] lg:leading-[21px]">
          {subtitle}
        </p>
      </div>
      {action}
    </section>
  )
}
