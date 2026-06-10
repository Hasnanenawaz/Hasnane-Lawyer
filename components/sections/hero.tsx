'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

const badges = ['Moot Court Champion', 'Published Author', 'Legal Intern', '4th Year BA LLB']

export function Hero() {
  const bgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = bgRef.current
    if (!el) return
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20
      const y = (e.clientY / window.innerHeight - 0.5) * 20
      el.style.transform = `translate(${x}px, ${y}px)`
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <section
      style={{
        minHeight: '100vh', position: 'relative', overflow: 'hidden',
        background: 'linear-gradient(145deg, #060d1c 0%, #0d1b38 35%, #0f2248 65%, #0b1a30 100%)',
        display: 'flex', alignItems: 'center',
      }}
    >
      {/* Animated background grid */}
      <div style={{
        position: 'absolute', inset: 0, overflow: 'hidden',
        backgroundImage: `
          linear-gradient(rgba(201,162,39,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(201,162,39,0.04) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }} />

      {/* Glowing orbs */}
      <div ref={bgRef} style={{ position: 'absolute', inset: 0, transition: 'transform 0.1s ease', pointerEvents: 'none' }}>
        <div style={{
          position: 'absolute', top: '15%', right: '10%',
          width: 500, height: 500, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,162,39,0.12) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }} />
        <div style={{
          position: 'absolute', bottom: '10%', left: '5%',
          width: 400, height: 400, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(26,52,97,0.6) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }} />
      </div>

      {/* Decorative scales of justice */}
      <div style={{
        position: 'absolute', right: '3%', top: '20%', opacity: 0.04,
        fontSize: 300, userSelect: 'none', lineHeight: 1,
      }}>⚖</div>

      <div style={{
        maxWidth: 1280, margin: '0 auto', padding: '100px 2rem 60px',
        width: '100%', position: 'relative', zIndex: 1,
        display: 'grid', gridTemplateColumns: '1fr auto', gap: 60, alignItems: 'center',
      }}
        className="hero-grid"
      >
        {/* Left: Text */}
        <div>
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 90, damping: 20 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(201,162,39,0.1)', border: '1px solid rgba(201,162,39,0.3)',
              padding: '6px 16px', borderRadius: 40, marginBottom: 28,
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#c9a227', display: 'inline-block' }} />
            <span style={{ color: '#c9a227', fontSize: 12, fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase' }}>
              BA LLB · 4th Year · Durg, India
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 80, damping: 18, delay: 0.1 }}
            style={{
              fontFamily: 'var(--font-playfair)', fontSize: 'clamp(42px, 7vw, 88px)',
              fontWeight: 900, lineHeight: 1.0, color: '#ffffff', marginBottom: 16,
            }}
          >
            Hasnane
            <br />
            <span style={{
              background: 'linear-gradient(90deg, #c9a227, #f0e0a0, #c9a227)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animation: 'shimmer 3s linear infinite',
            }}>
              Nawaz
            </span>
          </motion.h1>

          {/* Title */}
          <motion.p
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 80, damping: 18, delay: 0.18 }}
            style={{
              color: 'rgba(255,255,255,0.65)', fontSize: 'clamp(15px, 2vw, 19px)',
              fontWeight: 400, maxWidth: 540, lineHeight: 1.7, marginBottom: 36,
            }}
          >
            Aspiring legal professional with hands-on courtroom experience across criminal law,
            consumer protection &amp; NI Act litigation. Award-winning moot court advocate
            &amp; published legal author.
          </motion.p>

          {/* Badges */}
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.28 }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 44 }}
          >
            {badges.map((b, i) => (
              <motion.span
                key={b}
                initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 90, damping: 18, delay: 0.34 + i * 0.07 }}
                style={{
                  padding: '6px 14px', borderRadius: 20,
                  border: '1px solid rgba(201,162,39,0.4)',
                  color: 'rgba(255,255,255,0.8)', fontSize: 12, fontWeight: 500,
                  background: 'rgba(201,162,39,0.07)',
                }}
              >
                {b}
              </motion.span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 80, damping: 18, delay: 0.42 }}
            style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}
          >
            <a href="#contact" className="btn-gold" style={{ fontSize: 13, letterSpacing: 1.5 }}>
              Get In Touch
            </a>
            <a href="#experience" className="btn-outline-gold" style={{ fontSize: 13, letterSpacing: 1.5 }}>
              View Experience
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 70, damping: 20, delay: 0.55 }}
            style={{
              display: 'flex', gap: 40, marginTop: 56, flexWrap: 'wrap',
              paddingTop: 36, borderTop: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            {[
              { n: '5+', label: 'Legal Internships' },
              { n: '2×', label: 'Best Speaker Award' },
              { n: '6+', label: 'Articles Published' },
              { n: '20+', label: 'Cases Observed' },
            ].map(stat => (
              <div key={stat.label}>
                <div style={{ fontFamily: 'var(--font-playfair)', fontSize: 32, fontWeight: 800, color: '#c9a227' }}>
                  {stat.n}
                </div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 2, letterSpacing: 0.5 }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Photo */}
        <motion.div
          initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ type: 'spring', stiffness: 65, damping: 18, delay: 0.22 }}
          style={{ position: 'relative' }}
          className="hero-photo"
        >
          {/* Outer ring */}
          <div style={{
            position: 'absolute', inset: -20,
            border: '1px solid rgba(201,162,39,0.2)',
            borderRadius: '50%',
            animation: 'float 8s ease-in-out infinite',
          }} />
          <div style={{
            position: 'absolute', inset: -6,
            border: '2px solid rgba(201,162,39,0.35)',
            borderRadius: '50%',
          }} />

          {/* Photo */}
          <div style={{
            width: 380, height: 420,
            borderRadius: '50%',
            overflow: 'hidden',
            border: '4px solid #c9a227',
            boxShadow: '0 0 60px rgba(201,162,39,0.25), 0 20px 60px rgba(0,0,0,0.4)',
            position: 'relative',
          }}>
            <Image
              src="/hasnane-profile.jpg"
              alt="Hasnane Nawaz"
              fill
              style={{ objectFit: 'cover', objectPosition: 'center 15%' }}
              priority
            />
          </div>

          {/* Floating badge */}
          <motion.div
            animate={{ y: [-8, 8, -8] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute', bottom: -10, right: -20,
              background: 'linear-gradient(135deg, #c9a227, #e6c84a)',
              borderRadius: 12, padding: '10px 16px',
              boxShadow: '0 8px 24px rgba(201,162,39,0.3)',
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 800, color: '#0f1f40', letterSpacing: 1, textTransform: 'uppercase' }}>
              ⚖ BA LLB
            </div>
            <div style={{ fontSize: 10, color: 'rgba(15,31,64,0.7)', marginTop: 1 }}>4th Year</div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ type: 'spring', stiffness: 60, damping: 20, delay: 1.0 }}
        style={{
          position: 'absolute', bottom: 36, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        }}
      >
        <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase' }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}
          style={{ width: 1, height: 40, background: 'linear-gradient(180deg, #c9a227, transparent)' }}
        />
      </motion.div>

      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-photo { display: flex; justify-content: center; order: -1; }
          .hero-photo > div { width: 220px !important; height: 260px !important; }
        }
      `}</style>
    </section>
  )
}
