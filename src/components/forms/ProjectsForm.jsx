import { useResume } from '../../context/ResumeContext'
import { Input, Textarea, AddButton, RemoveButton, ItemCard } from '../ui/FormElements'

const emptyProject = {
  name: '', description: '', technologies: '', link: '', github: ''
}

export default function ProjectsForm() {
  const { resumeData, addItem, removeItem, updateItem } = useResume()
  const projects = resumeData.projects

  return (
    <div>
      {projects.map((item, idx) => (
        <ItemCard key={item.id}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Project #{idx + 1}
            </span>
            {projects.length > 1 && (
              <RemoveButton onClick={() => removeItem('projects', item.id)} />
            )}
          </div>
          <div className="space-y-3">
            <Input
              label="Project Name"
              placeholder="E-Commerce Platform"
              value={item.name}
              onChange={e => updateItem('projects', item.id, 'name', e.target.value)}
            />
            <Textarea
              label="Description"
              placeholder="Built a scalable e-commerce platform with real-time inventory management..."
              rows={3}
              value={item.description}
              onChange={e => updateItem('projects', item.id, 'description', e.target.value)}
            />
            <Input
              label="Technologies Used"
              placeholder="React, Node.js, PostgreSQL, Docker"
              value={item.technologies}
              onChange={e => updateItem('projects', item.id, 'technologies', e.target.value)}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                label="Live Link (optional)"
                placeholder="https://myproject.com"
                value={item.link}
                onChange={e => updateItem('projects', item.id, 'link', e.target.value)}
              />
              <Input
                label="GitHub Link (optional)"
                placeholder="https://github.com/user/repo"
                value={item.github}
                onChange={e => updateItem('projects', item.id, 'github', e.target.value)}
              />
            </div>
          </div>
        </ItemCard>
      ))}

      <AddButton
        onClick={() => addItem('projects', emptyProject)}
        label="Add Project"
      />
    </div>
  )
}
