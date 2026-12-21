import { toast } from 'react-toastify'
import iconCheckPaid from '../assets/home/icon-check-paid.svg'

type NotifySuccessOptions = {
  title: string
  hint?: string
}

export function notifySuccess({ title, hint }: NotifySuccessOptions) {
  toast.success(
    <div className="flex min-w-0 flex-col gap-0.5 text-[var(--ink)]">
      <p className="text-[13px] font-bold leading-[18px]">{title}</p>
      {hint ? <p className="text-xs leading-[17px]">{hint}</p> : null}
    </div>,
    {
      icon: () => (
        <img
          src={iconCheckPaid}
          alt=""
          width={18}
          height={18}
          className="size-[18px] shrink-0 invert"
        />
      ),
    },
  )
}
