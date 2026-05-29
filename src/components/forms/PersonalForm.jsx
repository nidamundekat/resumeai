import { useRef } from 'react'
import { FiUser, FiUpload, FiX } from 'react-icons/fi'
import { useResume } from '../../context/ResumeContext'
import { useToast } from '../../context/ToastContext'
import { Input, Textarea } from '../ui/FormElements'
import { fileToBase64 } from '../../utils/helpers'

export default function PersonalForm() {
  const { resumeData, updatePersonal } = useResume()
  const toast = useToast()
  const fileRef = useRef(null)
  const p = resumeData.personal

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) {
      toast.error('Photo must be under 2MB')
      return
    }
    try {
      const base64 = await fileToBase64(file)
      updatePersonal('photo', base64)
      toast.success('Photo uploaded!')
    } catch {
      toast.error('Failed to upload photo')
    }
  }

  return (
    <div className="space-y-4">
      {/* Photo Upload */}
      <div className="flex items-center gap-5 p-4 rounded-xl bg-gray-50 dark:bg-dark-600/50
        border border-dashed border-gray-200 dark:border-dark-400">
        {p.photo ? (
          <div className="relative">
            <img
              src={p.photo}
              alt="Profile"
              className="w-16 h-16 rounded-full object-cover border-2 border-primary-300"
            />
            <button
              onClick={() => updatePersonal('photo', null)}
              className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500
                text-white flex items-center justify-center text-xs hover:bg-red-600 transition-colors"
            >
              <FiX />
            </button>
          </div>
        ) : (
          <div className="w-16 h-16 rounded-full bg-gray-200 dark:bg-dark-500
            flex items-center justify-center">
            <FiUser className="text-gray-400 text-2xl" />
          </div>
        )}
        <div>
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Profile Photo</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">JPG or PNG, max 2MB</p>
          <button
            onClick={() => fileRef.current?.click()}
            className="flex items-center gap-1.5 text-xs font-medium text-primary-600 dark:text-primary-400
              hover:text-primary-700 px-3 py-1.5 rounded-lg bg-primary-50 dark:bg-primary-900/20
              hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors"
          >
            <FiUpload className="text-xs" />
            {p.photo ? 'Change Photo' : 'Upload Photo'}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handlePhotoUpload}
          />
        </div>
      </div>

      {/* Name & Title */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Input
          label="Full Name *"
          placeholder="Alex Johnson"
          value={p.fullName}
          onChange={e => updatePersonal('fullName', e.target.value)}
        />
        <Input
          label="Job Title *"
          placeholder="Senior Software Engineer"
          value={p.jobTitle}
          onChange={e => updatePersonal('jobTitle', e.target.value)}
        />
      </div>

      {/* Contact */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Input
          label="Email *"
          type="email"
          placeholder="alex@example.com"
          value={p.email}
          onChange={e => updatePersonal('email', e.target.value)}
        />
        <Input
          label="Phone"
          type="tel"
          placeholder="+1 (555) 000-0000"
          value={p.phone}
          onChange={e => updatePersonal('phone', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Input
          label="Location"
          placeholder="San Francisco, CA"
          value={p.location}
          onChange={e => updatePersonal('location', e.target.value)}
        />
        <Input
          label="Website"
          placeholder="https://alexjohnson.dev"
          value={p.website}
          onChange={e => updatePersonal('website', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Input
          label="LinkedIn"
          placeholder="linkedin.com/in/alexjohnson"
          value={p.linkedin}
          onChange={e => updatePersonal('linkedin', e.target.value)}
        />
        <Input
          label="GitHub"
          placeholder="github.com/alexjohnson"
          value={p.github}
          onChange={e => updatePersonal('github', e.target.value)}
        />
      </div>

      <Textarea
        label="Professional Summary"
        placeholder="Experienced software engineer with 5+ years building scalable web applications..."
        rows={4}
        value={p.summary}
        onChange={e => updatePersonal('summary', e.target.value)}
      />
    </div>
  )
}
