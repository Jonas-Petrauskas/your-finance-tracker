import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { RequireAuth } from './components/auth/RequireAuth'
import { SignedInLayout } from './components/Home/shared/SignedInLayout'
import { PageBoundary } from './components/ui/PageBoundary'
import {
  HomePage,
  LandingPage,
  MonthPage,
  PrivacyPage,
  SettingsPage,
  TermsPage,
} from './pages/lazyPages'

export default function App() {
  const { pathname } = useLocation()

  return (
    <PageBoundary resetKey={pathname} fallback={null}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route
          element={
            <RequireAuth>
              <SignedInLayout />
            </RequireAuth>
          }
        >
          <Route path="/months" element={<HomePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/months/:year/:month" element={<MonthPage />} />
        </Route>
        <Route path="/setup" element={<Navigate to="/months" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ToastContainer
        position="top-right"
        theme="dark"
        hideProgressBar
        autoClose={2500}
        className="app-toast-container"
      />
    </PageBoundary>
  )
}
