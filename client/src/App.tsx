import { Navigate, Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { RequireAuth } from './components/auth/RequireAuth'
import { SignedInLayout } from './components/Home/shared/SignedInLayout'
import { HomePage } from './pages/HomePage'
import { LandingPage } from './pages/LandingPage'
import { PrivacyPage, TermsPage } from './pages/LegalPage'
import { MonthPage } from './pages/MonthPage'
import { SettingsPage } from './pages/SettingsPage'

export default function App() {
  return (
    <>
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
    </>
  )
}
