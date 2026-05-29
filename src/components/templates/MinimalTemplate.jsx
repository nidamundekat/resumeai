import { FiMail, FiPhone, FiMapPin, FiGlobe, FiLinkedin, FiGithub, FiExternalLink } from 'react-icons/fi'
import { formatDate, getThemeColor } from '../../utils/helpers'

export default function MinimalTemplate({ data, themeColor = 'sky' }) {
  const { personal, education, experience, skills, projects, certifications, languages } = data
  const theme = getThemeColor(themeColor)
  const color = theme.primary

  const hasContent = (arr) => arr?.some(item => Object.values(item).some(v => v && v !== item.id))

  return (
    <div
      id="resume-preview"
      className="bg-white text-gray-900 px-10 py-10"
      style={{ fontFamily: "'DM Sans', sans-serif", minHeight: '297mm' }}
    >
      {/* Name */}
      <div className="mb-6 pb-5 border-b-2" style={{ borderColor: color }}>
        <h1 className="text-4xl font-bold text-gray-900 mb-1 tracking-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}>
          {personal.fullName || 'Your Name'}
        </h1>
        <p className="text-base font-medium mb-3" style={{ color }}>
          {personal.jobTitle || 'Your Job Title'}
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-gray-500">
          {personal.email && <ContactItem icon={FiMail} text={personal.email} />}
          {personal.phone && <ContactItem icon={FiPhone} text={personal.phone} />}
          {personal.location && <ContactItem icon={FiMapPin} text={personal.location} />}
          {personal.website && <ContactItem icon={FiGlobe} text={personal.website} />}
          {personal.linkedin && <ContactItem icon={FiLinkedin} text={personal.linkedin} />}
          {personal.github && <ContactItem icon={FiGithub} text={personal.github} />}
        </div>
      </div>

      {/* Summary */}
      {personal.summary && (
        <MinSection title="Summary" color={color}>
          <p className="text-sm text-gray-600 leading-relaxed">{personal.summary}</p>
        </MinSection>
      )}

      {/* Experience */}
      {hasContent(experience) && (
        <MinSection title="Experience" color={color}>
          {experience.filter(e => e.company || e.position).map((exp, i) => (
            <div key={exp.id} className={i > 0 ? 'mt-5' : ''}>
              <div className="flex items-start justify-between mb-0.5">
                <div>
                  <span className="text-sm font-bold text-gray-900">{exp.position}</span>
                  {exp.company && (
                    <span className="text-sm font-medium text-gray-500"> · {exp.company}</span>
                  )}
                </div>
                <span className="text-xs text-gray-400 flex-shrink-0 ml-3">
                  {formatDate(exp.startDate)}{exp.startDate ? ' – ' : ''}
                  {exp.current ? 'Present' : formatDate(exp.endDate)}
                  {exp.location ? ` · ${exp.location}` : ''}
                </span>
              </div>
              {exp.description && (
                <div className="text-xs text-gray-500 leading-relaxed whitespace-pre-line mt-1">
                  {exp.description}
                </div>
              )}
            </div>
          ))}
        </MinSection>
      )}

      {/* Education */}
      {hasContent(education) && (
        <MinSection title="Education" color={color}>
          {education.filter(e => e.institution || e.degree).map((edu, i) => (
            <div key={edu.id} className={`flex items-start justify-between ${i > 0 ? 'mt-3' : ''}`}>
              <div>
                <span className="text-sm font-bold text-gray-900">{edu.institution}</span>
                <p className="text-xs text-gray-500">
                  {edu.degree}{edu.field ? ` in ${edu.field}` : ''}
                  {edu.gpa ? ` · GPA ${edu.gpa}` : ''}
                </p>
              </div>
              <span className="text-xs text-gray-400 flex-shrink-0 ml-3">
                {formatDate(edu.startDate)}{edu.startDate ? ' – ' : ''}{formatDate(edu.endDate)}
              </span>
            </div>
          ))}
        </MinSection>
      )}

      {/* Skills */}
      {hasContent(skills) && (
        <MinSection title="Skills" color={color}>
          <div className="space-y-1.5">
            {skills.filter(s => s.items).map(skill => (
              <div key={skill.id} className="flex gap-2 text-sm">
                {skill.category && (
                  <span className="text-gray-400 font-medium w-28 flex-shrink-0 text-xs pt-0.5">
                    {skill.category}
                  </span>
                )}
                <span className="text-gray-700 text-xs leading-relaxed">
                  {skill.items}
                </span>
              </div>
            ))}
          </div>
        </MinSection>
      )}

      {/* Projects */}
      {hasContent(projects) && (
        <MinSection title="Projects" color={color}>
          {projects.filter(p => p.name).map((proj, i) => (
            <div key={proj.id} className={i > 0 ? 'mt-4' : ''}>
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-sm font-bold text-gray-900">{proj.name}</span>
                {proj.technologies && (
                  <span className="text-xs text-gray-400">— {proj.technologies}</span>
                )}
                {proj.link && (
                  <a href={proj.link} className="text-xs" style={{ color }}>
                    <FiExternalLink />
                  </a>
                )}
              </div>
              {proj.description && (
                <p className="text-xs text-gray-500 leading-relaxed">{proj.description}</p>
              )}
            </div>
          ))}
        </MinSection>
      )}

      {/* Certs + Languages row */}
      {(hasContent(certifications) || hasContent(languages)) && (
        <div className="grid grid-cols-2 gap-8">
          {hasContent(certifications) && (
            <MinSection title="Certifications" color={color}>
              {certifications.filter(c => c.name).map(cert => (
                <div key={cert.id} className="mb-1.5">
                  <p className="text-xs font-semibold text-gray-800">{cert.name}</p>
                  <p className="text-xs text-gray-500">
                    {cert.issuer}{cert.date ? ` · ${formatDate(cert.date)}` : ''}
                  </p>
                </div>
              ))}
            </MinSection>
          )}
          {hasContent(languages) && (
            <MinSection title="Languages" color={color}>
              {languages.filter(l => l.language).map(lang => (
                <p key={lang.id} className="text-xs text-gray-600 mb-1">
                  <span className="font-semibold text-gray-800">{lang.language}</span>
                  {' '}<span className="text-gray-400">· {lang.proficiency}</span>
                </p>
              ))}
            </MinSection>
          )}
        </div>
      )}
    </div>
  )
}

function ContactItem({ icon: Icon, text }) {
  return (
    <span className="flex items-center gap-1.5">
      <Icon className="flex-shrink-0 text-xs" />{text}
    </span>
  )
}

function MinSection({ title, color, children }) {
  return (
    <div className="mb-5">
      <h3 className="text-xs font-bold uppercase tracking-widest mb-2.5" style={{ color }}>
        {title}
      </h3>
      {children}
    </div>
  )
}
