import { Link } from 'react-router-dom'
import { FiFileText, FiGithub, FiTwitter, FiLinkedin, FiHeart } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 dark:border-dark-600 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500
                flex items-center justify-center">
                <FiFileText className="text-white text-sm" />
              </div>
              <span className="font-display font-bold text-lg text-gray-900 dark:text-white">
                Resume<span className="gradient-text">AI</span>
              </span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs leading-relaxed">
              Build stunning, ATS-optimized resumes with AI-powered suggestions.
              Land your dream job faster.
            </p>
            <div className="flex items-center gap-3 mt-5">
              {[
                { icon: FiGithub, href: '#', label: 'GitHub' },
                { icon: FiTwitter, href: '#', label: 'Twitter' },
                { icon: FiLinkedin, href: '#', label: 'LinkedIn' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="p-2 rounded-lg text-gray-400 hover:text-primary-500
                    hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all duration-200"
                >
                  <Icon className="text-lg" />
                </a>
              ))}
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Product</h4>
            <ul className="space-y-2">
              {['Builder', 'Templates', 'AI Features', 'PDF Export'].map(item => (
                <li key={item}>
                  <Link
                    to="/builder"
                    className="text-sm text-gray-500 dark:text-gray-400
                      hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Resources</h4>
            <ul className="space-y-2">
              {['Resume Tips', 'Career Blog', 'ATS Guide', 'FAQ'].map(item => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-gray-500 dark:text-gray-400
                      hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-gray-100 dark:border-dark-600 flex flex-col sm:flex-row
          items-center justify-between gap-4">
          <p className="text-xs text-gray-400 dark:text-gray-500">
            © {new Date().getFullYear()} ResumeAI. All rights reserved.
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500 flex items-center gap-1">
            Made with <FiHeart className="text-rose-400 text-xs" /> using React & Gemini AI
          </p>
        </div>
      </div>
    </footer>
  )
}
