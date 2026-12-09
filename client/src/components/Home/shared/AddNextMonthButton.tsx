import { useTranslation } from 'react-i18next'
import iconPlus from '../../../assets/home/icon-plus.svg'

type Props = {
  creating: boolean
  onClick: () => void
}

export function AddNextMonthButton({ creating, onClick }: Props) {
  const { t } = useTranslation()

  return (
    <button
      type="button"
      disabled={creating}
      onClick={onClick}
      className="inline-flex min-h-11 w-fit shrink-0 items-center justify-center gap-[7px] rounded-xl bg-[var(--brand)] px-[13px] py-[11px] text-[13px] font-semibold leading-[18px] text-[var(--panel)] transition-colors hover:bg-[var(--ink)] disabled:opacity-50"
    >
      <img
        src={iconPlus}
        alt=""
        width={15}
        height={15}
        className="size-[15px] shrink-0"
      />
      {creating ? t('home.addingNextMonth') : t('home.addNextMonth')}
    </button>
  )
}
