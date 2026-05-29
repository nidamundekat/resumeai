import { Link } from 'react-router-dom'
import { FiArrowRight, FiCheck } from 'react-icons/fi'
import { useResume } from '../context/ResumeContext'
import { useToast } from '../context/ToastContext'
import { getThemeColor } from '../utils/helpers'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const templates = [
  {
    id: 'modern',
    name: 'Modern',
    tagline: 'Two-column with a colorful header',
    description: 'A contemporary layout with a vibrant header and structured two-column body. Perfect for tech, design, and creative roles.',
    features: ['Sidebar for skills & certs', 'Colored header block', 'Tag-based skill display', 'Photo support'],
    badge: 'Most Popular',
    badgeColor: 'bg-primary-500',
  },
  {
    id: 'minimal',
    name: 'Minimal',
    tagline: 'Clean, distraction-free single column',
    description: 'A refined, single-column layout that focuses purely on content. Ideal for senior roles, academia, and consultants.',
    features: ['Clean typography', 'Maximum readability', 'ATS-friendly format', 'Elegant spacing'],
    badge: 'ATS Friendly',
    badgeColor: 'bg-emerald-500',
  },
  {
    id: 'professional',
    name: 'Professional',
    tagline: 'Sidebar with timeline experience',
    description: 'A sophisticated design with a colored sidebar and timeline-based work history. Great for management and executive positions.',
    features: ['Timeline work history', 'Colored sidebar', 'Project cards', 'Executive presence'],
    badge: 'Executive',
    badgeColor: 'bg-violet-500',
  },
]

const themeColors = [
  { id: 'sky', label: 'Sky Blue', color: '#0ea5e9' },
  { id: 'emerald', label: 'Emerald', color: '#10b981' },
  { id: 'violet', label: 'Violet', color: '#8b5cf6' },
  { id: 'rose', label: 'Rose', color: '#f43f5e' },
  { id: 'amber', label: 'Amber', color: '#f59e0b' },
]

export default function TemplatesPage() {
  const { template, setTemplate, themeColor, setThemeColor } = useResume()
  const toast = useToast()

  const selectTemplate = (id) => {
    setTemplate(id)
    toast.success(`${id.charAt(0).toUpperCase() + id.slice(1)} template selected!`)
  }

  return (
    <div className="min-h-screen bg-white dark:bg-dark-900">
      <Navbar />

      <div className="pt-28 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-14">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Choose Your <span className="gradient-text">Template</span>
            </h1>
            <p className="text-gray-500 dark:text-gray-400 max-w-lg mx-auto">
              All templates are fully responsive, PDF-ready, and professionally designed
              to make a strong first impression.
            </p>
          </div>

          {/* Theme Color Picker */}
          <div className="flex justify-center mb-12">
            <div className="card inline-flex items-center gap-4 px-6 py-4">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Accent Color:</span>
              <div className="flex items-center gap-2.5">
                {themeColors.map(tc => (
                  <button
                    key={tc.id}
                    onClick={() => { setThemeColor(tc.id); toast.success(`${tc.label} theme applied!`) }}
                    title={tc.label}
                    className="w-7 h-7 rounded-full transition-all duration-200 hover:scale-110
                      flex items-center justify-center"
                    style={{ background: tc.color }}
                  >
                    {themeColor === tc.id && (
                      <FiCheck className="text-white text-xs font-bold" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Template Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {templates.map(tmpl => {
              const isSelected = template === tmpl.id
              const tc = getThemeColor(themeColor)

              return (
                <div
                  key={tmpl.id}
                  className={`relative card overflow-hidden cursor-pointer transition-all duration-300
                    hover:-translate-y-2 hover:shadow-xl
                    ${isSelected ? 'ring-2 ring-offset-2 dark:ring-offset-dark-900' : ''}
                  `}
                  style={isSelected ? { ringColor: tc.primary } : {}}
                  onClick={() => selectTemplate(tmpl.id)}
                >
                  {/* Badge */}
                  <div className={`absolute top-3 right-3 px-2 py-0.5 rounded-full text-xs font-semibold text-white ${tmpl.badgeColor}`}>
                    {tmpl.badge}
                  </div>

                  {/* Template Preview Thumbnail */}
                  <div className="h-48 overflow-hidden"
                    style={{ background: isSelected ? tc.light + '40' : '#f9fafb' }}>
                    <TemplateThumbnail id={tmpl.id} color={tc.primary} />
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-bold text-gray-900 dark:text-white text-lg">{tmpl.name}</h3>
                      {isSelected && (
                        <span className="flex items-center gap-1 text-xs font-semibold"
                          style={{ color: tc.primary }}>
                          <FiCheck /> Selected
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">{tmpl.tagline}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                      {tmpl.description}
                    </p>
                    <ul className="space-y-1.5">
                      {tmpl.features.map(f => (
                        <li key={f} className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                          <FiCheck className="flex-shrink-0 text-emerald-500" />
                          {f}
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={(e) => { e.stopPropagation(); selectTemplate(tmpl.id) }}
                      className="mt-5 w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
                      style={isSelected
                        ? { background: tc.primary, color: 'white' }
                        : { background: tc.light + '80', color: tc.primary }
                      }
                    >
                      {isSelected ? '✓ Currently Selected' : 'Use This Template'}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>

          {/* CTA */}
          <div className="text-center">
            <Link to="/builder" className="btn-primary text-base px-8 py-4 rounded-2xl shadow-glow">
              Continue to Builder
              <FiArrowRight />
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

/* Mini thumbnail preview for each template */
function TemplateThumbnail({ id, color }) {
  if (id === 'modern') {
    return (
      <div className="p-3 scale-50 origin-top-left" style={{ width: '200%' }}>
        <div className="rounded overflow-hidden">
          <div className="h-16 px-4 py-3" style={{ background: color }}>
            <div className="w-20 h-3 bg-white/80 rounded mb-1" />
            <div className="w-14 h-2 bg-white/50 rounded" />
          </div>
          <div className="flex">
            <div className="w-2/5 p-3 space-y-2" style={{ background: color + '15' }}>
              {[80, 60, 90, 50, 70].map((w, i) => (
                <div key={i} className="h-1.5 rounded" style={{ width: `${w}%`, background: color + '60' }} />
              ))}
            </div>
            <div className="flex-1 p-3 space-y-1.5">
              {[90, 70, 80, 60, 85, 65, 75].map((w, i) => (
                <div key={i} className="h-1.5 rounded bg-gray-200" style={{ width: `${w}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }
  if (id === 'minimal') {
    return (
      <div className="p-5 space-y-3">
        <div className="h-4 rounded w-36" style={{ background: color }} />
        <div className="h-2.5 rounded w-28 bg-gray-300" />
        <div className="h-px bg-gray-200 my-2" />
        <div className="space-y-1.5">
          {[90, 75, 85, 60, 70, 80].map((w, i) => (
            <div key={i} className="h-1.5 rounded bg-gray-200" style={{ width: `${w}%` }} />
          ))}
        </div>
        <div className="h-px bg-gray-200 my-2" />
        <div className="space-y-1.5">
          {[80, 65, 75].map((w, i) => (
            <div key={i} className="h-1.5 rounded bg-gray-100" style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>
    )
  }
  // Professional
  return (
    <div className="flex h-full">
      <div className="w-2/5 p-3" style={{ background: color }}>
        <div className="w-10 h-10 rounded-full bg-white/30 mx-auto mb-2" />
        <div className="h-2 bg-white/60 rounded mb-1 mx-2" />
        <div className="h-1.5 bg-white/40 rounded mb-3 mx-4" />
        {[70, 85, 60, 75].map((w, i) => (
          <div key={i} className="h-1.5 rounded bg-white/30 mb-1.5 mx-1" style={{ width: `${w}%` }} />
        ))}
      </div>
      <div className="flex-1 p-3 space-y-1.5">
        {[80, 65, 90, 70, 75, 60, 85].map((w, i) => (
          <div key={i} className="h-1.5 rounded bg-gray-200" style={{ width: `${w}%` }} />
        ))}
      </div>
    </div>
  )
}
