import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export function LandingFooter() {
  const { t } = useTranslation()

  return (
    <footer className="flex w-full flex-col gap-2.5 bg-[#f0f2e9] px-5 py-4 lg:flex-row lg:items-center lg:gap-2.5 lg:px-11">
      <p className="min-w-0 flex-1 text-[10px] font-bold leading-[14px] tracking-wide text-[#526054]">
        {t('landing.footer.wordmark')}
      </p>
      <nav
        className="flex shrink-0 gap-2"
        aria-label={t('landing.footer.navLabel')}
      >
        <Link
          to="/privacy"
          className="rounded-[10px] border border-[#dbdfd3] bg-white px-3.5 py-[11px] text-[13px] font-bold text-[#202a20]"
        >
          {t('landing.footer.privacy')}
        </Link>
        <Link
          to="/terms"
          className="rounded-[10px] border border-[#dbdfd3] bg-white px-3.5 py-[11px] text-[13px] font-bold text-[#202a20]"
        >
          {t('landing.footer.terms')}
        </Link>
      </nav>
    </footer>
  )
}
