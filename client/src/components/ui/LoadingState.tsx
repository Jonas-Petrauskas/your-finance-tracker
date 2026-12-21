import { useTranslation } from 'react-i18next'
import brandMark from '../../assets/brand-mark.svg'

type Props = {
  label?: string
}

export function LoadingState({ label }: Props) {
  const { t } = useTranslation()

  return (
    <div
      className="flex flex-col gap-4 py-2"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="flex items-center gap-3">
        <div className="page-loader-mark relative flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[var(--brand)]">
          <span className="page-loader-ring absolute inset-[-4px] rounded-[14px]" aria-hidden />
          <img
            src={brandMark}
            alt=""
            width={20}
            height={20}
            className="relative size-5"
          />
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <p className="text-[15px] font-semibold leading-[21px] text-[var(--ink)]">
            {label ?? t('common.loadingTitle')}
          </p>
          <p className="text-[13px] leading-[18px] text-[var(--muted)]">
            {t('common.loadingHint')}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3" aria-hidden>
        <div className="page-loader-skel rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-4">
          <div className="flex flex-col gap-3">
            <div className="page-loader-bar h-3 w-1/3 rounded-full" />
            <div className="page-loader-bar h-8 w-2/3 rounded-[10px]" />
            <div className="flex gap-2">
              <div className="page-loader-bar h-10 flex-1 rounded-[10px]" />
              <div className="page-loader-bar h-10 flex-1 rounded-[10px]" />
              <div className="page-loader-bar h-10 flex-1 rounded-[10px]" />
            </div>
          </div>
        </div>
        <div className="page-loader-skel rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-4">
          <div className="flex flex-col gap-2.5">
            <div className="page-loader-bar h-3 w-1/4 rounded-full" />
            <div className="page-loader-bar h-12 w-full rounded-[10px]" />
            <div className="page-loader-bar h-12 w-full rounded-[10px]" />
          </div>
        </div>
      </div>

      <span className="sr-only">{t('common.loading')}</span>
    </div>
  )
}
