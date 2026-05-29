import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FiSun, FiMoon, FiMenu, FiX, FiFileText } from 'react-icons/fi'
import { useDarkMode } from '../../context/DarkModeContext'

export default function Navbar() {
  const { darkMode, toggle } = useDarkMode()
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/builder', label: 'Builder' },
    { to: '/templates', label: 'Templates' },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-4 mt-3">
        <nav className="max-w-6xl mx-auto glass rounded-2xl px-5 py-3
          shadow-lg shadow-black/10 dark:shadow-black/30">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500
                flex items-center justify-center shadow-md
                group-hover:shadow-glow transition-all duration-300">
                <FiFileText className="text-white text-sm" />
              </div>
              <span className="font-display font-bold text-lg text-gray-900 dark:text-white">
                Resume<span className="gradient-text">AI</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                    ${isActive(link.to)
                      ? 'bg-primary-500/10 text-primary-600 dark:text-primary-400'
                      : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100/50 dark:hover:bg-white/5'
                    }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={toggle}
                className="p-2 rounded-lg text-gray-600 dark:text-gray-300
                  hover:bg-gray-100/50 dark:hover:bg-white/5 transition-all duration-200"
                aria-label="Toggle dark mode"
              >
                {darkMode ? <FiSun className="text-amber-400" /> : <FiMoon />}
              </button>

              <Link
                to="/builder"
                className="hidden md:flex btn-primary text-sm py-2 px-4"
              >
                Build Resume
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileOpen(v => !v)}
                className="md:hidden p-2 rounded-lg text-gray-600 dark:text-gray-300
                  hover:bg-gray-100/50 dark:hover:bg-white/5 transition-all duration-200"
              >
                {mobileOpen ? <FiX /> : <FiMenu />}
              </button>
            </div>
          </div>

          {/* Mobile Nav */}
          {mobileOpen && (
            <div className="md:hidden mt-3 pt-3 border-t border-white/10 flex flex-col gap-1 animate-fade-in">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200
                    ${isActive(link.to)
                      ? 'bg-primary-500/10 text-primary-600 dark:text-primary-400'
                      : 'text-gray-700 dark:text-gray-300'
                    }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/builder"
                onClick={() => setMobileOpen(false)}
                className="btn-primary text-sm py-2.5 mt-1 justify-center"
              >
                Build Resume
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}
