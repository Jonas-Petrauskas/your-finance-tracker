import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export function LandingFooter() {
  const { t } = useTranslation()

  return (
    <footer className="flex w-full flex-col gap-2.5 border-t border-[var(--line)] bg-[var(--bank-soft)] px-5 py-4 lg:flex-row lg:items-center lg:gap-2.5 lg:px-11">
      <p className="min-w-0 flex-1 text-[13px] font-medium leading-[18px] text-[var(--muted)]">
        {t('landing.footer.wordmark')}
      </p>
      <nav
        className="flex shrink-0 gap-2"
        aria-label={t('landing.footer.navLabel')}
      >
        <Link
          to="/privacy"
          className="rounded-xl border border-[var(--line)] bg-[var(--panel)] px-3.5 py-[11px] text-[13px] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--brand-accent)]"
        >
          {t('landing.footer.privacy')}
        </Link>
        <Link
          to="/terms"
          className="rounded-xl border border-[var(--line)] bg-[var(--panel)] px-3.5 py-[11px] text-[13px] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--brand-accent)]"
        >
          {t('landing.footer.terms')}
        </Link>
      </nav>
    </footer>
  )
}
