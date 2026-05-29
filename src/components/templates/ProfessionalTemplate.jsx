import { FiMail, FiPhone, FiMapPin, FiGlobe, FiLinkedin, FiGithub, FiExternalLink } from 'react-icons/fi'
import { formatDate, getThemeColor } from '../../utils/helpers'

export default function ProfessionalTemplate({ data, themeColor = 'sky' }) {
  const { personal, education, experience, skills, projects, certifications, languages } = data
  const theme = getThemeColor(themeColor)
  const color = theme.primary

  const hasContent = (arr) => arr?.some(item => Object.values(item).some(v => v && v !== item.id))

  return (
    <div
      id="resume-preview"
      className="bg-white text-gray-900"
      style={{ fontFamily: "'DM Sans', sans-serif", minHeight: '297mm' }}
    >
      {/* Sidebar + Main layout */}
      <div className="flex h-full">
        {/* Sidebar */}
        <div className="w-72 flex-shrink-0 p-7 text-white" style={{ background: color }}>
          {/* Photo */}
          {personal.photo ? (
            <div className="flex justify-center mb-5">
              <img
                src={personal.photo}
                alt={personal.fullName}
                className="w-24 h-24 rounded-full object-cover"
                style={{ border: '3px solid rgba(255,255,255,0.3)' }}
              />
            </div>
          ) : (
            <div className="w-24 h-24 rounded-full bg-white/20 mx-auto mb-5" />
          )}

          {/* Name */}
          <h1 className="text-xl font-bold text-white text-center mb-0.5 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}>
            {personal.fullName || 'Your Name'}
          </h1>
          <p className="text-sm text-white/70 text-center mb-5">{personal.jobTitle}</p>

          {/* Contact */}
          <div className="space-y-2 mb-6 pb-6 border-b border-white/20">
            {personal.email && <SideContact icon={FiMail} text={personal.email} />}
            {personal.phone && <SideContact icon={FiPhone} text={personal.phone} />}
            {personal.location && <SideContact icon={FiMapPin} text={personal.location} />}
            {personal.website && <SideContact icon={FiGlobe} text={personal.website} />}
            {personal.linkedin && <SideContact icon={FiLinkedin} text={personal.linkedin} />}
            {personal.github && <SideContact icon={FiGithub} text={personal.github} />}
          </div>

          {/* Skills */}
          {hasContent(skills) && (
            <SideSection title="Skills">
              {skills.filter(s => s.items).map(skill => (
                <div key={skill.id} className="mb-3">
                  {skill.category && (
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-1">
                      {skill.category}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-1">
                    {skill.items.split(',').map((s, i) => s.trim() && (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded text-xs bg-white/15 text-white/90"
                      >
                        {s.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </SideSection>
          )}

          {/* Languages */}
          {hasContent(languages) && (
            <SideSection title="Languages">
              {languages.filter(l => l.language).map(lang => (
                <div key={lang.id} className="flex justify-between items-center mb-1.5">
                  <span className="text-xs text-white/80">{lang.language}</span>
                  <span className="text-xs text-white/50">{lang.proficiency}</span>
                </div>
              ))}
            </SideSection>
          )}

          {/* Certifications */}
          {hasContent(certifications) && (
            <SideSection title="Certifications">
              {certifications.filter(c => c.name).map(cert => (
                <div key={cert.id} className="mb-2">
                  <p className="text-xs font-medium text-white/90">{cert.name}</p>
                  <p className="text-xs text-white/50">{cert.issuer}</p>
                </div>
              ))}
            </SideSection>
          )}
        </div>

        {/* Main Content */}
        <div className="flex-1 p-7 space-y-6">
          {/* Summary */}
          {personal.summary && (
            <ProSection title="About Me" color={color}>
              <p className="text-sm text-gray-600 leading-relaxed">{personal.summary}</p>
            </ProSection>
          )}

          {/* Experience */}
          {hasContent(experience) && (
            <ProSection title="Work Experience" color={color}>
              {experience.filter(e => e.company || e.position).map((exp, i) => (
                <div key={exp.id} className={`relative pl-5 ${i > 0 ? 'mt-5' : ''}`}>
                  {/* Timeline dot */}
                  <div
                    className="absolute left-0 top-1 w-2 h-2 rounded-full"
                    style={{ background: color }}
                  />
                  <div
                    className="absolute left-[3.5px] top-3 bottom-0 w-px"
                    style={{ background: color + '30' }}
                  />

                  <div className="flex items-start justify-between mb-0.5">
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">{exp.position}</h4>
                      <p className="text-sm font-medium" style={{ color }}>{exp.company}</p>
                    </div>
                    <div className="text-right flex-shrink-0 ml-3">
                      <p className="text-xs text-gray-500">
                        {formatDate(exp.startDate)} – {exp.current ? 'Present' : formatDate(exp.endDate)}
                      </p>
                      {exp.location && <p className="text-xs text-gray-400">{exp.location}</p>}
                    </div>
                  </div>
                  {exp.description && (
                    <div className="text-xs text-gray-600 leading-relaxed whitespace-pre-line mt-1 mb-3">
                      {exp.description}
                    </div>
                  )}
                </div>
              ))}
            </ProSection>
          )}

          {/* Education */}
          {hasContent(education) && (
            <ProSection title="Education" color={color}>
              {education.filter(e => e.institution || e.degree).map((edu, i) => (
                <div key={edu.id} className={i > 0 ? 'mt-3 pt-3 border-t border-gray-100' : ''}>
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">{edu.institution}</h4>
                      <p className="text-xs text-gray-600">
                        {edu.degree}{edu.field ? ` · ${edu.field}` : ''}
                        {edu.gpa ? ` · GPA: ${edu.gpa}` : ''}
                      </p>
                    </div>
                    <p className="text-xs text-gray-500 flex-shrink-0 ml-3">
                      {formatDate(edu.startDate)} – {formatDate(edu.endDate)}
                    </p>
                  </div>
                </div>
              ))}
            </ProSection>
          )}

          {/* Projects */}
          {hasContent(projects) && (
            <ProSection title="Projects" color={color}>
              <div className="grid grid-cols-1 gap-3">
                {projects.filter(p => p.name).map(proj => (
                  <div
                    key={proj.id}
                    className="p-3 rounded-lg border border-gray-100"
                    style={{ borderLeftColor: color, borderLeftWidth: '3px' }}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-sm font-bold text-gray-900">{proj.name}</h4>
                      {proj.link && (
                        <a href={proj.link} style={{ color }} className="text-xs">
                          <FiExternalLink />
                        </a>
                      )}
                      {proj.github && (
                        <a href={proj.github} className="text-xs text-gray-400">
                          <FiGithub />
                        </a>
                      )}
                    </div>
                    {proj.description && (
                      <p className="text-xs text-gray-500 leading-relaxed mb-1.5">{proj.description}</p>
                    )}
                    {proj.technologies && (
                      <div className="flex flex-wrap gap-1">
                        {proj.technologies.split(',').map((t, i) => t.trim() && (
                          <span
                            key={i}
                            className="px-1.5 py-0.5 rounded text-xs font-medium"
                            style={{ background: color + '15', color }}
                          >
                            {t.trim()}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </ProSection>
          )}
        </div>
      </div>
    </div>
  )
}

function SideContact({ icon: Icon, text }) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="text-white/60 flex-shrink-0 text-xs" />
      <span className="text-xs text-white/80 break-all">{text}</span>
    </div>
  )
}

function SideSection({ title, children }) {
  return (
    <div className="mb-6">
      <h3 className="text-xs font-bold uppercase tracking-widest text-white/50 mb-3">
        {title}
      </h3>
      {children}
    </div>
  )
}

function ProSection({ title, color, children }) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-3">
        <div className="w-1.5 h-5 rounded-full" style={{ background: color }} />
        <h3 className="text-sm font-bold uppercase tracking-widest text-gray-700">{title}</h3>
      </div>
      {children}
    </div>
  )
}
