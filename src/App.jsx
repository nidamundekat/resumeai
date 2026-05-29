import { Routes, Route } from 'react-router-dom'
import { ResumeProvider } from './context/ResumeContext'
import { DarkModeProvider } from './context/DarkModeContext'
import { ToastProvider } from './context/ToastContext'
import LandingPage from './pages/LandingPage'
import BuilderPage from './pages/BuilderPage'
import TemplatesPage from './pages/TemplatesPage'

export default function App() {
  return (
    <DarkModeProvider>
      <ToastProvider>
        <ResumeProvider>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/builder" element={<BuilderPage />} />
            <Route path="/templates" element={<TemplatesPage />} />
            {/* Catch-all: redirect to home */}
            <Route path="*" element={<LandingPage />} />
          </Routes>
        </ResumeProvider>
      </ToastProvider>
    </DarkModeProvider>
  )
}
