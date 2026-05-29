import { createContext, useContext, useState, useCallback } from 'react'

const ResumeContext = createContext(null)

export const defaultResumeData = {
  personal: {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    linkedin: '',
    github: '',
    summary: '',
    photo: null,
  },
  education: [
    {
      id: '1',
      institution: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      gpa: '',
      description: '',
    },
  ],
  experience: [
    {
      id: '1',
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
    },
  ],
  skills: [
    { id: '1', category: 'Technical', items: '' },
    { id: '2', category: 'Soft Skills', items: '' },
  ],
  projects: [
    {
      id: '1',
      name: '',
      description: '',
      technologies: '',
      link: '',
      github: '',
    },
  ],
  certifications: [
    {
      id: '1',
      name: '',
      issuer: '',
      date: '',
      link: '',
    },
  ],
  languages: [
    { id: '1', language: '', proficiency: 'Fluent' },
  ],
}

export function ResumeProvider({ children }) {
  const [resumeData, setResumeData] = useState(defaultResumeData)
  const [template, setTemplate] = useState('modern')
  const [themeColor, setThemeColor] = useState('sky')
  const [activeSection, setActiveSection] = useState('personal')

  // Update a top-level section (personal, education array, etc.)
  const updateSection = useCallback((section, data) => {
    setResumeData(prev => ({ ...prev, [section]: data }))
  }, [])

  // Update personal fields specifically
  const updatePersonal = useCallback((field, value) => {
    setResumeData(prev => ({
      ...prev,
      personal: { ...prev.personal, [field]: value }
    }))
  }, [])

  // Add an item to an array section
  const addItem = useCallback((section, template) => {
    const id = Date.now().toString()
    setResumeData(prev => ({
      ...prev,
      [section]: [...prev[section], { ...template, id }]
    }))
  }, [])

  // Remove an item from an array section by id
  const removeItem = useCallback((section, id) => {
    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].filter(item => item.id !== id)
    }))
  }, [])

  // Update a specific item in an array section
  const updateItem = useCallback((section, id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].map(item =>
        item.id === id ? { ...item, [field]: value } : item
      )
    }))
  }, [])

  // Reset to defaults
  const resetResume = useCallback(() => {
    setResumeData(defaultResumeData)
  }, [])

  return (
    <ResumeContext.Provider value={{
      resumeData,
      setResumeData,
      updateSection,
      updatePersonal,
      addItem,
      removeItem,
      updateItem,
      template,
      setTemplate,
      themeColor,
      setThemeColor,
      activeSection,
      setActiveSection,
      resetResume,
    }}>
      {children}
    </ResumeContext.Provider>
  )
}

export function useResume() {
  const ctx = useContext(ResumeContext)
  if (!ctx) throw new Error('useResume must be used inside ResumeProvider')
  return ctx
}
