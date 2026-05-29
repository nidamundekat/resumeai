import { FiMail, FiPhone, FiMapPin, FiGlobe, FiLinkedin, FiGithub, FiExternalLink } from 'react-icons/fi'
import { formatDate, getThemeColor } from '../../utils/helpers'

export default function ModernTemplate({ data, themeColor = 'sky' }) {
  const { personal, education, experience, skills, projects, certifications, languages } = data
  const theme = getThemeColor(themeColor)
  const color = theme.primary
  const lightColor = theme.light

  const hasContent = (arr) => arr?.some(item => Object.values(item).some(v => v && v !== item.id))

  return (
    <div
      id="resume-preview"
      className="bg-white text-gray-900 font-body"
      style={{ fontFamily: "'DM Sans', sans-serif", minHeight: '297mm' }}
    >
      {/* Header */}
      <div style={{ background: color }} className="px-8 py-8 text-white">
        <div className="flex items-start gap-6">
          {personal.photo && (
            <img
              src={personal.photo}
              alt={personal.fullName}
              className="w-20 h-20 rounded-full object-cover border-3 border-white/30 flex-shrink-0"
              style={{ border: '3px solid rgba(255,255,255,0.4)' }}
            />
          )}
          <div className="flex-1 min-w-0">
            <h1 className="text-3xl font-bold text-white mb-1 leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}>
              {personal.fullName || 'Your Name'}
            </h1>
            <p className="text-lg font-light text-white/80 mb-4">
              {personal.jobTitle || 'Your Job Title'}
            </p>

            {/* Contact Row */}
            <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-white/80">
              {personal.email && (
                <span className="flex items-center gap-1.5">
                  <FiMail className="flex-shrink-0" />{personal.email}
                </span>
              )}
              {personal.phone && (
                <span className="flex items-center gap-1.5">
                  <FiPhone className="flex-shrink-0" />{personal.phone}
                </span>
              )}
              {personal.location && (
                <span className="flex items-center gap-1.5">
                  <FiMapPin className="flex-shrink-0" />{personal.location}
                </span>
              )}
              {personal.website && (
                <span className="flex items-center gap-1.5">
                  <FiGlobe className="flex-shrink-0" />{personal.website}
                </span>
              )}
              {personal.linkedin && (
                <span className="flex items-center gap-1.5">
                  <FiLinkedin className="flex-shrink-0" />{personal.linkedin}
                </span>
              )}
              {personal.github && (
                <span className="flex items-center gap-1.5">
                  <FiGithub className="flex-shrink-0" />{personal.github}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Left Column */}
        <div className="w-2/5 p-6 space-y-5" style={{ background: lightColor + '33', borderRight: '1px solid ' + lightColor }}>
          {/* Skills */}
          {hasContent(skills) && (
            <Section title="Skills" color={color}>
              {skills.filter(s => s.category || s.items).map(skill => (
                <div key={skill.id} className="mb-3">
                  {skill.category && (
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                      {skill.category}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-1">
                    {skill.items.split(',').map((s, i) => s.trim() && (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded text-xs font-medium"
                        style={{ background: lightColor, color: color }}
                      >
                        {s.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </Section>
          )}

          {/* Languages */}
          {hasContent(languages) && (
            <Section title="Languages" color={color}>
              {languages.filter(l => l.language).map(lang => (
                <div key={lang.id} className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-700">{lang.language}</span>
                  <span className="text-xs text-gray-500 font-medium">{lang.proficiency}</span>
                </div>
              ))}
            </Section>
          )}

          {/* Certifications */}
          {hasContent(certifications) && (
            <Section title="Certifications" color={color}>
              {certifications.filter(c => c.name).map(cert => (
                <div key={cert.id} className="mb-3">
                  <p className="text-sm font-semibold text-gray-800">{cert.name}</p>
                  <p className="text-xs text-gray-500">{cert.issuer}</p>
                  {cert.date && <p className="text-xs text-gray-400">{formatDate(cert.date)}</p>}
                </div>
              ))}
            </Section>
          )}
        </div>

        {/* Right Column */}
        <div className="flex-1 p-6 space-y-5">
          {/* Summary */}
          {personal.summary && (
            <Section title="Professional Summary" color={color}>
              <p className="text-sm text-gray-600 leading-relaxed">{personal.summary}</p>
            </Section>
          )}

          {/* Experience */}
          {hasContent(experience) && (
            <Section title="Work Experience" color={color}>
              {experience.filter(e => e.company || e.position).map((exp, i) => (
                <div key={exp.id} className={i > 0 ? 'mt-4 pt-4 border-t border-gray-100' : ''}>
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
                    <div className="mt-1.5 text-xs text-gray-600 leading-relaxed whitespace-pre-line">
                      {exp.description}
                    </div>
                  )}
                </div>
              ))}
            </Section>
          )}

          {/* Education */}
          {hasContent(education) && (
            <Section title="Education" color={color}>
              {education.filter(e => e.institution || e.degree).map((edu, i) => (
                <div key={edu.id} className={i > 0 ? 'mt-3 pt-3 border-t border-gray-100' : ''}>
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">{edu.institution}</h4>
                      <p className="text-xs text-gray-600">
                        {edu.degree}{edu.field ? ` · ${edu.field}` : ''}
                      </p>
                      {edu.gpa && <p className="text-xs text-gray-500">GPA: {edu.gpa}</p>}
                    </div>
                    <p className="text-xs text-gray-500 flex-shrink-0 ml-3">
                      {formatDate(edu.startDate)} – {formatDate(edu.endDate)}
                    </p>
                  </div>
                </div>
              ))}
            </Section>
          )}

          {/* Projects */}
          {hasContent(projects) && (
            <Section title="Projects" color={color}>
              {projects.filter(p => p.name).map((proj, i) => (
                <div key={proj.id} className={i > 0 ? 'mt-3 pt-3 border-t border-gray-100' : ''}>
                  <div className="flex items-start justify-between mb-0.5">
                    <h4 className="text-sm font-bold text-gray-900">{proj.name}</h4>
                    <div className="flex items-center gap-2 ml-2">
                      {proj.link && (
                        <a href={proj.link} className="text-xs" style={{ color }}>
                          <FiExternalLink />
                        </a>
                      )}
                      {proj.github && (
                        <a href={proj.github} className="text-xs text-gray-500">
                          <FiGithub />
                        </a>
                      )}
                    </div>
                  </div>
                  {proj.description && (
                    <p className="text-xs text-gray-600 leading-relaxed mb-1">{proj.description}</p>
                  )}
                  {proj.technologies && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {proj.technologies.split(',').map((t, i) => t.trim() && (
                        <span
                          key={i}
                          className="px-1.5 py-0.5 rounded text-xs"
                          style={{ background: lightColor + '80', color: '#555' }}
                        >
                          {t.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </Section>
          )}
        </div>
      </div>
    </div>
  )
}

function Section({ title, color, children }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <h3 className="text-xs font-bold uppercase tracking-widest" style={{ color }}>
          {title}
        </h3>
        <div className="flex-1 h-px" style={{ background: color + '40' }} />
      </div>
      {children}
    </div>
  )
}
