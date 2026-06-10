'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const skills = [
  { category: 'Legal Skills', icon: '⚖', color: '#c9a227', items: ['Legal Research & Fact-finding', 'Drafting Bail Applications', 'Witness Examination', 'Case Preparation', 'Dictation & Transcription', 'Consumer Law Proceedings'] },
  { category: 'Communication', icon: '🎤', color: '#4a7c59', items: ['Moot Court Advocacy', 'Legal Content Writing', 'Client Communication', 'Oral Argumentation', 'Social Media Content', 'Public Speaking'] },
  { category: 'Technical', icon: '💻', color: '#2d5a8e', items: ['MS Word & Excel', 'Google Workspace', 'PowerPoint Presentations', 'Touch Typing', 'Online Legal Research', 'Legal Documentation'] },
]

const certifications = [
  { name: 'Certified Content Marketer', org: 'Professional Certification', icon: '📜' },
  { name: 'Certified Online Legal Researcher', org: 'Professional Certification', icon: '🔍' },
]

export function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.12 })

  return (
    <section id="skills" style={{ background: '#eef4ff', padding: '100px 0' }}>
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
            Competencies
          </p>
          <h2 style={{ fontFamily: 'var(--font-playfair)', fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 800, color: '#0f1f40' }}>
            Skills & Certifications
          </h2>
        </motion.div>

        {/* Skill columns */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, marginBottom: 48 }}>
          {skills.map((sk, i) => (
            <motion.div
              key={sk.category}
              initial={{ opacity: 0, y: 36 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ type: 'spring', stiffness: 85, damping: 18, delay: i * 0.1 }}
              className="card-hover"
              style={{
                background: '#ffffff', borderRadius: 18, padding: '32px 28px',
                border: '1px solid rgba(100,149,237,0.18)',
                boxShadow: '0 2px 16px rgba(15,31,64,0.06)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = `${sk.color}55` }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(100,149,237,0.18)' }}
            >
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 10,
                  background: `${sk.color}15`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 22,
                }}>
                  {sk.icon}
                </div>
                <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: 18, fontWeight: 700, color: '#0f1f40' }}>
                  {sk.category}
                </h3>
              </div>

              {/* Skill pills */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {sk.items.map((item, j) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -10 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.1 + j * 0.05 }}
                    style={{ display: 'flex', alignItems: 'center', gap: 10 }}
                  >
                    <div style={{
                      width: 6, height: 6, borderRadius: '50%',
                      background: sk.color, flexShrink: 0,
                    }} />
                    <span style={{ color: '#374151', fontSize: 14, fontWeight: 500 }}>{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 style={{
            fontFamily: 'var(--font-playfair)', fontSize: 24, fontWeight: 700,
            color: '#0f1f40', marginBottom: 20, textAlign: 'center',
          }}>
            Certifications
          </h3>
          <div style={{ display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap' }}>
            {certifications.map(cert => (
              <div
                key={cert.name}
                style={{
                  background: 'linear-gradient(135deg, #0f1f40, #1a3461)',
                  borderRadius: 16, padding: '24px 32px',
                  border: '1px solid rgba(201,162,39,0.3)',
                  display: 'flex', alignItems: 'center', gap: 16,
                  minWidth: 300,
                }}
              >
                <span style={{ fontSize: 36 }}>{cert.icon}</span>
                <div>
                  <div style={{ color: '#ffffff', fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{cert.name}</div>
                  <div style={{ color: '#c9a227', fontSize: 12, fontWeight: 600 }}>{cert.org}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
