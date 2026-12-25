import { Component, Suspense, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

type Props = {
  /** Shown while the page file loads. */
  fallback: ReactNode
  /** A new value clears an earlier failure, so navigation still works. */
  resetKey: string
  children: ReactNode
}

type State = { failed: boolean; resetKey: string }

function PageLoadError() {
  const { t } = useTranslation()
  return (
    <main className="flex w-full flex-1 flex-col items-start gap-3 px-5 py-5 md:px-9 md:py-7">
      <p role="alert" className="text-[15px] font-semibold text-[var(--ink)]">
        {t('errors.pageLoad')}
      </p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="inline-flex min-h-11 items-center justify-center rounded-[12px] border border-[var(--line)] bg-[var(--panel)] px-4 text-[13px] font-bold text-[var(--ink)]"
      >
        {t('common.retry')}
      </button>
    </main>
  )
}

export class PageBoundary extends Component<Props, State> {
  state: State = { failed: false, resetKey: this.props.resetKey }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  static getDerivedStateFromProps(props: Props, state: State): State | null {
    return props.resetKey === state.resetKey
      ? null
      : { failed: false, resetKey: props.resetKey }
  }

  render() {
    if (this.state.failed) return <PageLoadError />
    return <Suspense fallback={this.props.fallback}>{this.props.children}</Suspense>
  }
}
