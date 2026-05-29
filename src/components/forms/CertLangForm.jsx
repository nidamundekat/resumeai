import { useResume } from '../../context/ResumeContext'
import { Input, Select, AddButton, RemoveButton, ItemCard } from '../ui/FormElements'

/* ─── Certifications ─────────────────────────────────────── */
const emptyCert = { name: '', issuer: '', date: '', link: '' }

export function CertificationsForm() {
  const { resumeData, addItem, removeItem, updateItem } = useResume()
  const certs = resumeData.certifications

  return (
    <div>
      {certs.map((item, idx) => (
        <ItemCard key={item.id}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Certification #{idx + 1}
            </span>
            {certs.length > 1 && (
              <RemoveButton onClick={() => removeItem('certifications', item.id)} />
            )}
          </div>
          <div className="space-y-3">
            <Input
              label="Certification Name"
              placeholder="AWS Certified Solutions Architect"
              value={item.name}
              onChange={e => updateItem('certifications', item.id, 'name', e.target.value)}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                label="Issuing Organization"
                placeholder="Amazon Web Services"
                value={item.issuer}
                onChange={e => updateItem('certifications', item.id, 'issuer', e.target.value)}
              />
              <Input
                label="Date Issued"
                type="month"
                value={item.date}
                onChange={e => updateItem('certifications', item.id, 'date', e.target.value)}
              />
            </div>
            <Input
              label="Credential URL (optional)"
              placeholder="https://www.credly.com/..."
              value={item.link}
              onChange={e => updateItem('certifications', item.id, 'link', e.target.value)}
            />
          </div>
        </ItemCard>
      ))}
      <AddButton
        onClick={() => addItem('certifications', emptyCert)}
        label="Add Certification"
      />
    </div>
  )
}

/* ─── Languages ──────────────────────────────────────────── */
const emptyLang = { language: '', proficiency: 'Fluent' }
const proficiencyOptions = [
  { value: 'Native', label: 'Native' },
  { value: 'Fluent', label: 'Fluent' },
  { value: 'Advanced', label: 'Advanced (C1)' },
  { value: 'Intermediate', label: 'Intermediate (B1–B2)' },
  { value: 'Beginner', label: 'Beginner (A1–A2)' },
]

export function LanguagesForm() {
  const { resumeData, addItem, removeItem, updateItem } = useResume()
  const langs = resumeData.languages

  return (
    <div>
      {langs.map((item, idx) => (
        <ItemCard key={item.id}>
          <div className="flex items-start gap-3">
            <div className="flex-1 grid grid-cols-2 gap-3">
              <Input
                label="Language"
                placeholder="English"
                value={item.language}
                onChange={e => updateItem('languages', item.id, 'language', e.target.value)}
              />
              <Select
                label="Proficiency"
                options={proficiencyOptions}
                value={item.proficiency}
                onChange={e => updateItem('languages', item.id, 'proficiency', e.target.value)}
              />
            </div>
            {langs.length > 1 && (
              <div className="mt-7">
                <RemoveButton onClick={() => removeItem('languages', item.id)} />
              </div>
            )}
          </div>
        </ItemCard>
      ))}
      <AddButton
        onClick={() => addItem('languages', emptyLang)}
        label="Add Language"
      />
    </div>
  )
}
