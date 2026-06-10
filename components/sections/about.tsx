'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'

const traits = [
  { icon: '⚖', title: 'Criminal Law', desc: 'POCSO, NI Act, bail applications, and trial procedure expertise' },
  { icon: '📋', title: 'Legal Research', desc: 'Certified Online Legal Researcher with fact-finding expertise' },
  { icon: '🎤', title: 'Moot Court', desc: '2× Best Speaker Award, National Quarter-Finalist' },
  { icon: '✍', title: 'Legal Writing', desc: 'Published author on AI law, Fintech, cybercrime & deepfakes' },
]

export function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <section id="about" style={{ background: '#eef4ff', padding: '100px 0' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 2rem' }} ref={ref}>

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', stiffness: 80, damping: 20 }}
          style={{ textAlign: 'center', marginBottom: 72 }}
        >
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
            <div className="gold-divider" />
          </div>
          <p style={{ color: '#c9a227', fontSize: 12, letterSpacing: 3, textTransform: 'uppercase', fontWeight: 700, marginBottom: 12 }}>
            Who I Am
          </p>
          <h2 style={{ fontFamily: 'var(--font-playfair)', fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 800, color: '#0f1f40' }}>
            About Hasnane
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}
          className="about-grid">

          {/* Photo side */}
          <motion.div
            initial={{ opacity: 0, x: -48 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ type: 'spring', stiffness: 70, damping: 18, delay: 0.1 }}
            style={{ position: 'relative' }}
          >
            <div style={{
              borderRadius: 20, overflow: 'hidden',
              boxShadow: '0 30px 80px rgba(15,31,64,0.2)',
              position: 'relative', aspectRatio: '4/5',
            }}>
              <Image src="/hasnane-2.jpg" alt="Hasnane Nawaz" fill style={{ objectFit: 'cover' }} />
              {/* Overlay caption */}
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                background: 'linear-gradient(transparent, rgba(15,31,64,0.9))',
                padding: '40px 24px 24px',
              }}>
                <div style={{ color: '#c9a227', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', fontWeight: 600 }}>
                  Bharti Vishwavidyalaya
                </div>
                <div style={{ color: '#ffffff', fontFamily: 'var(--font-playfair)', fontSize: 18, fontWeight: 700, marginTop: 4 }}>
                  BA LLB · 2023–2028
                </div>
              </div>
            </div>

            {/* Floating card */}
            <motion.div
              animate={{ y: [-6, 6, -6] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute', top: 30, right: -28,
                background: '#0f1f40', borderRadius: 14, padding: '16px 20px',
                boxShadow: '0 16px 40px rgba(15,31,64,0.35)',
                border: '1px solid rgba(201,162,39,0.3)',
              }}
            >
              <div style={{ color: '#c9a227', fontSize: 24, fontWeight: 800, fontFamily: 'var(--font-playfair)' }}>2023</div>
              <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: 11, marginTop: 2 }}>Started Law School</div>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 48 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ type: 'spring', stiffness: 70, damping: 18, delay: 0.15 }}
          >
            <h3 style={{
              fontFamily: 'var(--font-playfair)', fontSize: 'clamp(24px, 3vw, 36px)',
              fontWeight: 700, color: '#0f1f40', marginBottom: 20, lineHeight: 1.3,
            }}>
              A Future Advocate <br />
              <span style={{ color: '#c9a227' }}>Shaping Justice</span>
            </h3>

            <p style={{ color: '#374151', fontSize: 16, lineHeight: 1.85, marginBottom: 16 }}>
              I am <strong style={{ color: '#0f1f40' }}>Hasnane Nawaz</strong>, a 4th year BA LLB student at Bharti Vishwavidyalaya,
              Durg with a deep commitment to the legal profession. My journey spans multiple district courts,
              diverse legal internships, and national-level moot court competitions.
            </p>

            <p style={{ color: '#374151', fontSize: 16, lineHeight: 1.85, marginBottom: 32 }}>
              From drafting bail applications in criminal matters to arguing before panels at national competitions,
              I combine theoretical knowledge with practical courtroom experience. I&apos;m also a published author
              exploring the intersection of law, technology, and society.
            </p>

            {/* Education */}
            <div style={{
              background: '#0f1f40', borderRadius: 14, padding: '20px 24px',
              marginBottom: 32, border: '1px solid rgba(201,162,39,0.2)',
            }}>
              <div style={{ color: '#c9a227', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', fontWeight: 700, marginBottom: 14 }}>
                Education
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#c9a227', marginTop: 7, flexShrink: 0 }} />
                  <div>
                    <div style={{ color: '#ffffff', fontWeight: 600, fontSize: 15 }}>BA LLB (Hons.) · 2023–2028</div>
                    <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: 13 }}>Bharti Vishwavidyalaya, Durg, India</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'rgba(201,162,39,0.4)', marginTop: 7, flexShrink: 0 }} />
                  <div>
                    <div style={{ color: '#ffffff', fontWeight: 600, fontSize: 15 }}>Higher Secondary · Humanities</div>
                    <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: 13 }}>Kendriya Vidyalaya, Durg, India</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Trait cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {traits.map((t, i) => (
                <motion.div
                  key={t.title}
                  initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.08 }}
                  style={{
                    background: '#ffffff', borderRadius: 14, padding: '16px 18px',
                    border: '1px solid #e8e3d8',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
                  }}
                  className="card-hover"
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,162,39,0.5)' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#e8e3d8' }}
                >
                  <div style={{ fontSize: 22, marginBottom: 6 }}>{t.icon}</div>
                  <div style={{ fontWeight: 700, fontSize: 13, color: '#0f1f40', marginBottom: 4 }}>{t.title}</div>
                  <div style={{ fontSize: 11, color: '#6b7280', lineHeight: 1.5 }}>{t.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  )
}
