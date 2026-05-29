import { useState } from 'react'
import { FiZap, FiCopy, FiCheck } from 'react-icons/fi'
import { useResume } from '../../context/ResumeContext'
import { useToast } from '../../context/ToastContext'
import { generateWithGemini } from '../../utils/gemini'
import { Input, Select, Spinner } from '../ui/FormElements'

const expOptions = [
  { value: 'Fresher', label: 'Fresher / Entry Level (0–1 year)' },
  { value: 'Junior', label: 'Junior (1–3 years)' },
  { value: 'Mid-level', label: 'Mid-level (3–5 years)' },
  { value: 'Senior', label: 'Senior (5–8 years)' },
  { value: 'Lead', label: 'Lead / Principal (8+ years)' },
]

export default function AIGeneratorForm() {
  const { updatePersonal } = useResume()
  const toast = useToast()

  const [jobRole, setJobRole] = useState('')
  const [skills, setSkills] = useState('')
  const [experienceLevel, setExperienceLevel] = useState('Mid-level')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [copied, setCopied] = useState(null)

  const handleGenerate = async () => {
    if (!jobRole.trim()) {
      toast.error('Please enter a job role')
      return
    }
    if (!skills.trim()) {
      toast.error('Please enter at least one skill')
      return
    }

    setLoading(true)
    setResult(null)

    try {
      const data = await generateWithGemini({ jobRole, skills, experienceLevel })
      setResult(data)
      toast.success('AI content generated!')
    } catch (err) {
      toast.error(err.message || 'Failed to generate content. Check your API key.')
    } finally {
      setLoading(false)
    }
  }

  const applyToResume = (field, value) => {
    updatePersonal(field, value)
    toast.success(`${field === 'summary' ? 'Summary' : 'Objective'} applied to resume!`)
  }

  const copyToClipboard = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
      setTimeout(() => setCopied(null), 2000)
      toast.success('Copied to clipboard!')
    } catch {
      toast.error('Copy failed')
    }
  }

  return (
    <div className="space-y-5">

      <Input
        label="Target Job Role *"
        placeholder="e.g. Full Stack Developer, Product Manager"
        value={jobRole}
        onChange={e => setJobRole(e.target.value)}
      />
      <Input
        label="Your Key Skills *"
        placeholder="e.g. React, Node.js, AWS, Agile, Leadership"
        value={skills}
        onChange={e => setSkills(e.target.value)}
      />
      <Select
        label="Experience Level"
        options={expOptions}
        value={experienceLevel}
        onChange={e => setExperienceLevel(e.target.value)}
      />

      <button
        onClick={handleGenerate}
        disabled={loading}
        className="w-full flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl
          font-semibold text-white text-sm
          bg-gradient-to-r from-violet-600 via-primary-500 to-accent-500
          hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed
          shadow-lg hover:shadow-glow transition-all duration-300 transform hover:-translate-y-0.5"
      >
        {loading ? (
          <>
            <Spinner size="sm" className="text-white" />
            Generating with AI...
          </>
        ) : (
          <>
            <FiZap className="text-base" />
            Generate with AI
          </>
        )}
      </button>

      {/* Results */}
      {result && (
        <div className="space-y-4 animate-slide-up">
          {result.summary && (
            <ResultCard
              title="Professional Summary"
              text={result.summary}
              onApply={() => applyToResume('summary', result.summary)}
              onCopy={() => copyToClipboard(result.summary, 'summary')}
              copied={copied === 'summary'}
            />
          )}
          {result.objective && (
            <ResultCard
              title="Career Objective"
              text={result.objective}
              onApply={() => applyToResume('objective', result.objective)}
              onCopy={() => copyToClipboard(result.objective, 'objective')}
              copied={copied === 'objective'}
            />
          )}
        </div>
      )}
    </div>
  )
}

function ResultCard({ title, text, onApply, onCopy, copied }) {
  return (
    <div className="rounded-xl border border-violet-200 dark:border-violet-800/50
      bg-violet-50 dark:bg-violet-900/10 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5
        border-b border-violet-200 dark:border-violet-800/50">
        <span className="text-xs font-semibold text-violet-700 dark:text-violet-400 uppercase tracking-wider">
          {title}
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={onCopy}
            className="p-1.5 rounded-lg text-violet-500 hover:bg-violet-100
              dark:hover:bg-violet-900/30 transition-colors"
            title="Copy"
          >
            {copied ? <FiCheck className="text-emerald-500 text-sm" /> : <FiCopy className="text-sm" />}
          </button>
          <button
            onClick={onApply}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg
              bg-violet-600 hover:bg-violet-700 text-white transition-colors"
          >
            Apply to Resume
          </button>
        </div>
      </div>
      <p className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        {text}
      </p>
    </div>
  )
}
