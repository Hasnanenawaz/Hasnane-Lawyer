'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const experiences = [
  {
    role: 'Legal Intern',
    org: 'District Court, Durg',
    mentor: 'Under Advocate Ashok Sharma',
    period: 'February 2026 – Present',
    type: 'Criminal & Civil',
    color: '#c9a227',
    points: [
      'Drafted legal applications including accused absence applications and regular bail applications.',
      'Gained hands-on experience in witness examination and cross-examination under expert guidance.',
      'Developed understanding of SDM court procedures and administrative legal processes.',
      'Assisted in day-to-day case preparation and court proceedings.',
    ],
  },
  {
    role: 'Legal Intern',
    org: 'Under Advocate Ujjwal Pachkawde',
    mentor: '',
    period: 'October 2025 – January 2026',
    type: 'Criminal Law',
    color: '#5b9cde',
    points: [
      'Observed and assisted in handling various criminal matters including POCSO cases, attempt to murder, theft, and robbery.',
      'Gained practical exposure to criminal trial procedures and court functioning.',
      'Learned the step-by-step process involved in filing, hearings, and case progression in criminal law matters.',
    ],
  },
  {
    role: 'Legal Intern',
    org: 'Under Advocate Rakesh Dubey',
    mentor: '',
    period: 'May 2025 – September 2025',
    type: 'NI Act & Consumer',
    color: '#4db6ac',
    points: [
      'Gained practical exposure to cheque dishonour litigation under the Negotiable Instruments Act, 1881.',
      'Observed live courtroom proceedings focusing on cross-examination strategies and procedural conduct.',
      'Acquired working knowledge of obtaining certified judicial documents.',
      'Attended Consumer Court hearings — insights into legal remedies under consumer protection legislation.',
      'Studied the Rent Control Act and its implementation in tenancy-related disputes.',
    ],
  },
  {
    role: 'Content Creator & Sales',
    org: 'Budding Mariners',
    mentor: '',
    period: 'August 2024 – December 2024',
    type: 'Legal Content',
    color: '#66bb8a',
    points: [
      'Created law-focused social media content that simplifies complex legal concepts for public awareness.',
      'Managed digital outreach and sales operations.',
    ],
  },
  {
    role: 'Legal Intern',
    org: 'District Court, Durg',
    mentor: 'Under Advocate M.P. Singh',
    period: 'May 2024 – June 2024',
    type: 'General Practice',
    color: '#a97fe0',
    points: [
      'Observed over 20 live cases — firsthand insight into courtroom procedures.',
      'Learned how to schedule court hearings — essential case management skill.',
      'Acquired practical experience in document handling and presentation before the bench.',
      'Attended 20+ counseling sessions deepening understanding of client relations and communication.',
    ],
  },
  {
    role: 'Legal Intern',
    org: 'Truth and Youth',
    mentor: '',
    period: 'November 2023 – December 2023',
    type: 'Legal Research & Writing',
    color: '#e8874a',
    points: [
      'Authored over six articles and blogs on current legal issues including deepfakes, cybercrime, and Fintech.',
      'Enhanced research and writing skills with mastery in citation and plagiarism compliance.',
      'Provided fresh legal perspective on emerging technology-law intersections.',
    ],
  },
]

export function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="experience" style={{ background: '#0f1f40', padding: '100px 0' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 2rem' }} ref={ref}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', stiffness: 80, damping: 20 }}
          style={{ textAlign: 'center', marginBottom: 72 }}
        >
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
            <div className="gold-divider" />
          </div>
          <p style={{ color: '#c9a227', fontSize: 12, letterSpacing: 3, textTransform: 'uppercase', fontWeight: 700, marginBottom: 12 }}>
            Career Timeline
          </p>
          <h2 style={{ fontFamily: 'var(--font-playfair)', fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 800, color: '#ffffff' }}>
            Legal Experience
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 16, marginTop: 12, maxWidth: 500, margin: '12px auto 0' }}>
            From district courts to national competitions — a journey across legal practice
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="timeline-line" style={{ maxWidth: 840, margin: '0 auto' }}>
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ type: 'spring', stiffness: 75, damping: 18, delay: i * 0.08 }}
              style={{ display: 'flex', gap: 32, marginBottom: 40, paddingLeft: 56, position: 'relative' }}
            >
              {/* Timeline dot */}
              <div style={{
                position: 'absolute', left: 16, top: 20,
                width: 18, height: 18, borderRadius: '50%',
                background: exp.color, border: '3px solid #0f1f40',
                boxShadow: `0 0 0 3px ${exp.color}40`,
                zIndex: 1,
              }} />

              {/* Card */}
              <div style={{
                flex: 1, background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 16, padding: '24px 28px',
                transition: 'background 0.3s, border-color 0.3s',
              }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.07)'
                  ;(e.currentTarget as HTMLElement).style.borderColor = `${exp.color}50`
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)'
                  ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 6 }}>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: 20, fontWeight: 700, color: '#ffffff', marginBottom: 4 }}>
                      {exp.role}
                    </h3>
                    <div style={{ color: exp.color, fontWeight: 600, fontSize: 14 }}>{exp.org}</div>
                    {exp.mentor && <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 12, marginTop: 2 }}>{exp.mentor}</div>}
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{
                      background: `${exp.color}20`, color: exp.color,
                      border: `1px solid ${exp.color}40`,
                      padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 700,
                      letterSpacing: 0.5, marginBottom: 6, whiteSpace: 'nowrap',
                    }}>
                      {exp.type}
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 12 }}>{exp.period}</div>
                  </div>
                </div>

                <ul style={{ marginTop: 16, paddingLeft: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {exp.points.map((pt, j) => (
                    <li key={j} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                      <span style={{ color: exp.color, flexShrink: 0, marginTop: 3, fontSize: 10 }}>▶</span>
                      <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14, lineHeight: 1.65 }}>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
