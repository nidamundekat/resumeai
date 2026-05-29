import { useResume } from '../../context/ResumeContext'
import { Input, Textarea, AddButton, RemoveButton, ItemCard } from '../ui/FormElements'

const emptyEdu = {
  institution: '', degree: '', field: '',
  startDate: '', endDate: '', gpa: '', description: '',
}

export default function EducationForm() {
  const { resumeData, addItem, removeItem, updateItem } = useResume()
  const edu = resumeData.education

  return (
    <div>
      {edu.map((item, idx) => (
        <ItemCard key={item.id}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Education #{idx + 1}
            </span>
            {edu.length > 1 && (
              <RemoveButton onClick={() => removeItem('education', item.id)} />
            )}
          </div>

          <div className="space-y-3">
            <Input
              label="Institution"
              placeholder="Stanford University"
              value={item.institution}
              onChange={e => updateItem('education', item.id, 'institution', e.target.value)}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                label="Degree"
                placeholder="Bachelor of Science"
                value={item.degree}
                onChange={e => updateItem('education', item.id, 'degree', e.target.value)}
              />
              <Input
                label="Field of Study"
                placeholder="Computer Science"
                value={item.field}
                onChange={e => updateItem('education', item.id, 'field', e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <Input
                label="Start Date"
                type="month"
                value={item.startDate}
                onChange={e => updateItem('education', item.id, 'startDate', e.target.value)}
              />
              <Input
                label="End Date"
                type="month"
                value={item.endDate}
                onChange={e => updateItem('education', item.id, 'endDate', e.target.value)}
              />
              <Input
                label="GPA (optional)"
                placeholder="3.9"
                value={item.gpa}
                onChange={e => updateItem('education', item.id, 'gpa', e.target.value)}
              />
            </div>
            <Textarea
              label="Additional Details"
              placeholder="Relevant coursework, honors, activities..."
              rows={2}
              value={item.description}
              onChange={e => updateItem('education', item.id, 'description', e.target.value)}
            />
          </div>
        </ItemCard>
      ))}

      <AddButton
        onClick={() => addItem('education', emptyEdu)}
        label="Add Education"
      />
    </div>
  )
}
