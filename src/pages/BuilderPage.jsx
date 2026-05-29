import { useState } from 'react'
import {
  FiUser, FiBookOpen, FiBriefcase, FiCode, FiFolder,
  FiAward, FiGlobe, FiZap, FiLayout, FiEye, FiEyeOff,
  FiRefreshCw, FiGrid
} from 'react-icons/fi'
import { useResume } from '../context/ResumeContext'
import { useToast } from '../context/ToastContext'
import { getThemeColor } from '../utils/helpers'
import Navbar from '../components/layout/Navbar'
import ResumePreview from '../components/preview/ResumePreview'
import PersonalForm from '../components/forms/PersonalForm'
import EducationForm from '../components/forms/EducationForm'
import ExperienceForm from '../components/forms/ExperienceForm'
import SkillsForm from '../components/forms/SkillsForm'
import ProjectsForm from '../components/forms/ProjectsForm'
import { CertificationsForm, LanguagesForm } from '../components/forms/CertLangForm'
import AIGeneratorForm from '../components/forms/AIGeneratorForm'
import { CollapsibleSection } from '../components/ui/FormElements'

const templates = ['modern', 'minimal', 'professional']
const themeColorsList = [
  { id: 'sky', color: '#0ea5e9' },
  { id: 'emerald', color: '#10b981' },
  { id: 'violet', color: '#8b5cf6' },
  { id: 'rose', color: '#f43f5e' },
  { id: 'amber', color: '#f59e0b' },
]

const sections = [
  { id: 'personal',       icon: FiUser,     label: 'Personal Info',    Component: PersonalForm },
  { id: 'ai',             icon: FiZap,      label: 'AI Generator',     Component: AIGeneratorForm },
  { id: 'experience',     icon: FiBriefcase,label: 'Experience',        Component: ExperienceForm },
  { id: 'education',      icon: FiBookOpen, label: 'Education',        Component: EducationForm },
  { id: 'skills',         icon: FiCode,     label: 'Skills',           Component: SkillsForm },
  { id: 'projects',       icon: FiFolder,   label: 'Projects',         Component: ProjectsForm },
  { id: 'certifications', icon: FiAward,    label: 'Certifications',   Component: CertificationsForm },
  { id: 'languages',      icon: FiGlobe,    label: 'Languages',        Component: LanguagesForm },
]

export default function BuilderPage() {
  const { template, setTemplate, themeColor, setThemeColor, resetResume } = useResume()
  const toast = useToast()
  const [showPreview, setShowPreview] = useState(false) // mobile toggle

  const tc = getThemeColor(themeColor)

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all resume data? This cannot be undone.')) {
      resetResume()
      toast.info('Resume data cleared.')
    }
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-50 dark:bg-dark-900">
      <Navbar />

      {/* Top bar (below navbar) */}
       <div className="flex-shrink-0 mt-16 px-4 py-2 bg-white dark:bg-dark-800
  border-b border-gray-200 dark:border-dark-600 flex flex-wrap items-center justify-between gap-2">
        {/* Template switcher */}
        <div className="flex items-center gap-2">
          <FiLayout className="text-gray-400 text-sm" />
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400 hidden sm:inline">Template:</span>
          <div className="flex gap-1">
            {templates.map(t => (
              <button
                key={t}
                onClick={() => { setTemplate(t); toast.success(`${t} template applied`) }}
                className={`px-3 py-1 rounded-lg text-xs font-medium capitalize transition-all duration-200
                  ${template === t
                    ? 'text-white shadow-sm'
                    : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-dark-600'
                  }`}
                style={template === t ? { background: tc.primary } : {}}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Theme colors + reset */}
        <div className="flex items-center gap-3">
          <FiGrid className="text-gray-400 text-sm hidden sm:block" />
          <div className="flex gap-1.5">
            {themeColorsList.map(tc2 => (
              <button
                key={tc2.id}
                onClick={() => { setThemeColor(tc2.id); toast.success('Theme updated!') }}
                className="w-5 h-5 rounded-full transition-all hover:scale-125"
                style={{ background: tc2.color, outline: themeColor === tc2.id ? `2px solid ${tc2.color}` : 'none', outlineOffset: '2px' }}
                title={tc2.id}
              />
            ))}
          </div>

          <button
            onClick={handleReset}
            className="p-1.5 rounded-lg text-gray-400 hover:text-red-500
              hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200"
            title="Reset resume"
          >
            <FiRefreshCw className="text-sm" />
          </button>

          {/* Mobile preview toggle */}
          <button
            onClick={() => setShowPreview(v => !v)}
            className="lg:hidden flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg
              bg-gray-100 dark:bg-dark-600 text-gray-600 dark:text-gray-300"
          >
            {showPreview ? <FiEyeOff className="text-sm" /> : <FiEye className="text-sm" />}
            {showPreview ? 'Edit' : 'Preview'}
          </button>
        </div>
      </div>

      {/* Main split layout */}
      <div className="flex-1 overflow-hidden flex">
        {/* Left: Form Panel */}
        <div className={`${showPreview ? 'hidden' : 'flex'} lg:flex flex-col w-full lg:w-[460px] xl:w-[520px]
          flex-shrink-0 overflow-y-auto bg-white dark:bg-dark-800
          border-r border-gray-200 dark:border-dark-600`}>
          <div className="p-4 space-y-0">
            {sections.map(({ id, icon: Icon, label, Component }) => (
              <CollapsibleSection
                key={id}
                title={label}
                icon={Icon}
                defaultOpen={id === 'personal'}
              >
                <Component />
              </CollapsibleSection>
            ))}
          </div>
        </div>

        {/* Right: Preview Panel */}
        <div className={`${showPreview ? 'flex' : 'hidden'} lg:flex flex-col flex-1 min-w-0
          bg-gray-100 dark:bg-dark-800`}>
          <ResumePreview />
        </div>
      </div>
    </div>
  )
}
