/**
 * Validates resume data before export/submission
 */
export function validateResumeData(data) {
  const errors = []

  if (!data.personal.fullName?.trim()) {
    errors.push('Full name is required')
  }
  if (!data.personal.email?.trim()) {
    errors.push('Email address is required')
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.personal.email)) {
    errors.push('Please enter a valid email address')
  }
  if (!data.personal.jobTitle?.trim()) {
    errors.push('Job title is required')
  }

  return { valid: errors.length === 0, errors }
}

/**
 * Format a date string for display
 */
export function formatDate(dateStr) {
  if (!dateStr) return ''
  try {
    const [year, month] = dateStr.split('-')
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    return `${months[parseInt(month) - 1]} ${year}`
  } catch {
    return dateStr
  }
}

/**
 * Convert image file to base64 data URL
 */
export function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(new Error('Failed to read file'))
    reader.readAsDataURL(file)
  })
}

/**
 * Get theme color hex value from name
 */
export const themeColors = {
  sky:     { primary: '#0ea5e9', light: '#e0f2fe', name: 'Sky Blue' },
  emerald: { primary: '#10b981', light: '#d1fae5', name: 'Emerald' },
  violet:  { primary: '#8b5cf6', light: '#ede9fe', name: 'Violet' },
  rose:    { primary: '#f43f5e', light: '#ffe4e6', name: 'Rose' },
  amber:   { primary: '#f59e0b', light: '#fef3c7', name: 'Amber' },
}

export function getThemeColor(name) {
  return themeColors[name] || themeColors.sky
}
