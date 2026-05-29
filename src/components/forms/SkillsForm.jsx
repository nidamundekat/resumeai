import { useResume } from '../../context/ResumeContext'
import { Input, AddButton, RemoveButton, ItemCard } from '../ui/FormElements'

const emptySkill = { category: '', items: '' }

export default function SkillsForm() {
  const { resumeData, addItem, removeItem, updateItem } = useResume()
  const skills = resumeData.skills

  return (
    <div>
      <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
        Group skills by category. Separate items with commas.
      </p>
      {skills.map((item, idx) => (
        <ItemCard key={item.id}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Skill Group #{idx + 1}
            </span>
            {skills.length > 1 && (
              <RemoveButton onClick={() => removeItem('skills', item.id)} />
            )}
          </div>
          <div className="space-y-3">
            <Input
              label="Category"
              placeholder="e.g. Programming Languages"
              value={item.category}
              onChange={e => updateItem('skills', item.id, 'category', e.target.value)}
            />
            <Input
              label="Skills (comma-separated)"
              placeholder="e.g. JavaScript, TypeScript, Python, Go"
              value={item.items}
              onChange={e => updateItem('skills', item.id, 'items', e.target.value)}
            />
            {/* Skill tags preview */}
            {item.items && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {item.items.split(',').map((s, i) => s.trim() && (
                  <span
                    key={i}
                    className="px-2.5 py-0.5 rounded-full text-xs font-medium
                      bg-primary-50 dark:bg-primary-900/30
                      text-primary-700 dark:text-primary-300
                      border border-primary-100 dark:border-primary-800/40"
                  >
                    {s.trim()}
                  </span>
                ))}
              </div>
            )}
          </div>
        </ItemCard>
      ))}

      <AddButton
        onClick={() => addItem('skills', emptySkill)}
        label="Add Skill Category"
      />
    </div>
  )
}
