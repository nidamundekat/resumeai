import { useResume } from '../../context/ResumeContext'
import { Input, Textarea, AddButton, RemoveButton, Checkbox, ItemCard } from '../ui/FormElements'

const emptyExp = {
  company: '', position: '', location: '',
  startDate: '', endDate: '', current: false, description: '',
}

export default function ExperienceForm() {
  const { resumeData, addItem, removeItem, updateItem } = useResume()
  const exp = resumeData.experience

  return (
    <div>
      {exp.map((item, idx) => (
        <ItemCard key={item.id}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Position #{idx + 1}
            </span>
            {exp.length > 1 && (
              <RemoveButton onClick={() => removeItem('experience', item.id)} />
            )}
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                label="Company"
                placeholder="Google"
                value={item.company}
                onChange={e => updateItem('experience', item.id, 'company', e.target.value)}
              />
              <Input
                label="Position / Title"
                placeholder="Senior Software Engineer"
                value={item.position}
                onChange={e => updateItem('experience', item.id, 'position', e.target.value)}
              />
            </div>
            <Input
              label="Location"
              placeholder="Mountain View, CA"
              value={item.location}
              onChange={e => updateItem('experience', item.id, 'location', e.target.value)}
            />
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Start Date"
                type="month"
                value={item.startDate}
                onChange={e => updateItem('experience', item.id, 'startDate', e.target.value)}
              />
              {!item.current ? (
                <Input
                  label="End Date"
                  type="month"
                  value={item.endDate}
                  onChange={e => updateItem('experience', item.id, 'endDate', e.target.value)}
                />
              ) : (
                <div className="flex items-end pb-3">
                  <span className="text-sm text-primary-600 dark:text-primary-400 font-medium">Present</span>
                </div>
              )}
            </div>
            <Checkbox
              label="I currently work here"
              checked={item.current}
              onChange={e => {
                updateItem('experience', item.id, 'current', e.target.checked)
                if (e.target.checked) updateItem('experience', item.id, 'endDate', '')
              }}
            />
            <Textarea
              label="Key Responsibilities & Achievements"
              placeholder="• Led development of microservices architecture serving 10M+ users&#10;• Reduced API response time by 40% through query optimization&#10;• Mentored 3 junior engineers"
              rows={4}
              value={item.description}
              onChange={e => updateItem('experience', item.id, 'description', e.target.value)}
            />
          </div>
        </ItemCard>
      ))}

      <AddButton
        onClick={() => addItem('experience', emptyExp)}
        label="Add Experience"
      />
    </div>
  )
}
