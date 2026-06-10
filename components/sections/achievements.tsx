'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const achievements = [
  {
    year: 'Aug 2025',
    icon: '🏆',
    title: 'Intra-College Moot Court Champion',
    subtitle: '2nd Consecutive Win · Best Speaker Award',
    desc: 'Won the intra-college moot court competition for the second time, reaffirming advocacy skills. Received the Best Speaker award for outstanding legal argumentation.',
    highlight: true,
  },
  {
    year: 'Jan 2025',
    icon: '🗂️',
    title: 'College Fest Organizing Committee',
    subtitle: 'Organizational & Management Excellence',
    desc: 'Served as a member of the College Fest Organizing Committee. Developed strong organizational and management skills through hands-on event coordination.',
    highlight: false,
  },
  {
    year: 'Sep 2024',
    icon: '🌏',
    title: 'National Moot Court — Quarter Finalist',
    subtitle: 'Inter-College National Competition',
    desc: 'Represented the college in a national inter-college moot court competition. Reached the quarter-finals, competing with teams from across the country.',
    highlight: true,
  },
  {
    year: 'Aug 2024',
    icon: '🥇',
    title: 'Intra-College Moot Court Champion',
    subtitle: '1st Place · Best Speaker Award',
    desc: 'Won the intra-college moot court competition, competing against 15 teams. Awarded Best Speaker for outstanding advocacy and presentation.',
    highlight: true,
  },
]

export function Achievements() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.12 })

  return (
    <section id="achievements" style={{ background: '#f8faff', padding: '100px 0' }}>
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
            College Experience
          </p>
          <h2 style={{ fontFamily: 'var(--font-playfair)', fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 800, color: '#0f1f40' }}>
            Achievements & Awards
          </h2>
          <p style={{ color: '#6b7280', fontSize: 16, marginTop: 12, maxWidth: 480, margin: '12px auto 0' }}>
            From campus competitions to national stages — a record of excellence
          </p>
        </motion.div>

        {/* Featured banner */}
        <motion.div
          initial={{ opacity: 0, y: 36 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', stiffness: 75, damping: 18, delay: 0.1 }}
          style={{
            background: 'linear-gradient(135deg, #0f1f40 0%, #1a3461 100%)',
            borderRadius: 20, padding: '40px 48px', marginBottom: 48,
            border: '1px solid rgba(201,162,39,0.3)',
            display: 'flex', gap: 32, alignItems: 'center', flexWrap: 'wrap',
            position: 'relative', overflow: 'hidden',
          }}
        >
          {/* Background glow */}
          <div style={{
            position: 'absolute', top: -50, right: -50, width: 300, height: 300,
            borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,162,39,0.15), transparent)',
            pointerEvents: 'none',
          }} />
          <div style={{ fontSize: 72 }}>🏆</div>
          <div style={{ flex: 1 }}>
            <div style={{ color: '#c9a227', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', fontWeight: 700, marginBottom: 8 }}>
              Signature Achievement
            </div>
            <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: 28, fontWeight: 800, color: '#ffffff', marginBottom: 8 }}>
              2× Best Speaker Award Winner
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 15, lineHeight: 1.7, maxWidth: 560 }}>
              Hasnane has demonstrated exceptional advocacy skills, winning the Best Speaker award twice
              in intra-college moot court competitions and advancing to the quarter-finals at national level.
            </p>
          </div>
          <div style={{
            background: 'rgba(201,162,39,0.15)', border: '1px solid rgba(201,162,39,0.4)',
            borderRadius: 12, padding: '16px 24px', textAlign: 'center',
          }}>
            <div style={{ fontFamily: 'var(--font-playfair)', fontSize: 42, fontWeight: 800, color: '#c9a227' }}>2×</div>
            <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12 }}>Champion</div>
          </div>
        </motion.div>

        {/* Achievement cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
          {achievements.map((ach, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ type: 'spring', stiffness: 85, damping: 18, delay: 0.15 + i * 0.09 }}
              style={{
                background: '#ffffff', borderRadius: 16, padding: '28px',
                border: `1px solid ${ach.highlight ? 'rgba(201,162,39,0.35)' : '#e8e3d8'}`,
                borderTop: ach.highlight ? '3px solid #c9a227' : '1px solid #e8e3d8',
                boxShadow: ach.highlight ? '0 4px 24px rgba(201,162,39,0.1)' : '0 1px 4px rgba(0,0,0,0.04)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
                cursor: 'default',
              }}
              className="card-hover"
              onMouseEnter={e => {
                ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,162,39,0.5)'
                ;(e.currentTarget as HTMLElement).style.boxShadow = '0 12px 36px rgba(201,162,39,0.15)'
              }}
              onMouseLeave={e => {
                ;(e.currentTarget as HTMLElement).style.borderColor = ach.highlight ? 'rgba(201,162,39,0.35)' : '#e8e3d8'
                ;(e.currentTarget as HTMLElement).style.boxShadow = ach.highlight ? '0 4px 24px rgba(201,162,39,0.1)' : '0 1px 4px rgba(0,0,0,0.04)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <span style={{ fontSize: 36 }}>{ach.icon}</span>
                <span style={{
                  background: ach.highlight ? 'linear-gradient(135deg, #c9a227, #e6c84a)' : '#f3f4f6',
                  color: ach.highlight ? '#0f1f40' : '#6b7280',
                  padding: '4px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700,
                }}>
                  {ach.year}
                </span>
              </div>
              <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: 18, fontWeight: 700, color: '#0f1f40', marginBottom: 4, lineHeight: 1.35 }}>
                {ach.title}
              </h3>
              <p style={{ color: '#c9a227', fontSize: 12, fontWeight: 600, marginBottom: 10, letterSpacing: 0.3 }}>
                {ach.subtitle}
              </p>
              <p style={{ color: '#6b7280', fontSize: 14, lineHeight: 1.65 }}>
                {ach.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
