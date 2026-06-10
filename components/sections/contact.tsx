'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const inp: React.CSSProperties = {
    width: '100%', padding: '14px 18px', borderRadius: 10,
    border: '1.5px solid rgba(255,255,255,0.14)', background: 'rgba(255,255,255,0.06)',
    color: '#ffffff', fontSize: 14, outline: 'none',
    fontFamily: 'var(--font-inter)', transition: 'border-color 0.25s, box-shadow 0.25s',
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    await new Promise(r => setTimeout(r, 1200))
    setStatus('sent')
  }

  return (
    <section id="contact" style={{ background: '#0f1f40', padding: '100px 0' }}>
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
            Get In Touch
          </p>
          <h2 style={{ fontFamily: 'var(--font-playfair)', fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 800, color: '#ffffff' }}>
            Contact Hasnane
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 16, marginTop: 12 }}>
            Open to internship opportunities, legal research collaborations &amp; consultations
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 64, alignItems: 'start' }}
          className="contact-grid">

          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ type: 'spring', stiffness: 70, damping: 18, delay: 0.1 }}
          >
            <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: 26, fontWeight: 700, color: '#ffffff', marginBottom: 16 }}>
              Let&apos;s Collaborate
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 15, lineHeight: 1.75, marginBottom: 36 }}>
              Whether you&apos;re looking for a dedicated legal intern, a research collaborator, or want to
              discuss legal matters — I&apos;m always open to meaningful conversations.
            </p>

            {/* Contact cards */}
            {[
              { icon: '✉', label: 'Email', value: 'hasnanenawaz@gmail.com', href: 'mailto:hasnanenawaz@gmail.com' },
              { icon: '◎', label: 'Location', value: 'Durg, Chhattisgarh, India', href: null },
            ].map(item => (
              <div key={item.label} style={{
                display: 'flex', gap: 18, alignItems: 'center',
                marginBottom: 16, padding: '18px 22px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 14,
                transition: 'border-color 0.2s',
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                  background: 'rgba(201,162,39,0.1)',
                  border: '1px solid rgba(201,162,39,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#c9a227', fontSize: 16,
                }}>{item.icon}</div>
                <div>
                  <div style={{ color: '#c9a227', fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 3 }}>
                    {item.label}
                  </div>
                  {item.href ? (
                    <a href={item.href} style={{ color: 'rgba(255,255,255,0.82)', fontSize: 14, textDecoration: 'none' }}>
                      {item.value}
                    </a>
                  ) : (
                    <span style={{ color: 'rgba(255,255,255,0.82)', fontSize: 14 }}>{item.value}</span>
                  )}
                </div>
              </div>
            ))}

            {/* Areas */}
            <div style={{ marginTop: 32 }}>
              <p style={{ color: '#c9a227', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', fontWeight: 700, marginBottom: 12 }}>
                Open For
              </p>
              {['Legal Internships', 'Research Collaborations', 'Content & Writing Projects', 'Moot Court Coaching'].map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <span style={{ color: '#c9a227', fontSize: 10 }}>▶</span>
                  <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ type: 'spring', stiffness: 70, damping: 18, delay: 0.2 }}
          >
            {status === 'sent' ? (
              <div style={{
                background: 'rgba(74,124,89,0.15)', border: '1px solid rgba(74,124,89,0.4)',
                borderRadius: 16, padding: '48px 40px', textAlign: 'center',
              }}>
                <div style={{ fontSize: 56, marginBottom: 16 }}>✅</div>
                <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: 24, fontWeight: 700, color: '#ffffff', marginBottom: 8 }}>
                  Message Sent!
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 15 }}>
                  Thank you for reaching out. Hasnane will get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <label style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 7, letterSpacing: 0.5 }}>Your Name</label>
                    <input
                      style={inp} placeholder="Full name" value={form.name} required
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      onFocus={e => { e.currentTarget.style.borderColor = '#c9a227'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(201,162,39,0.18), 0 0 12px rgba(201,162,39,0.1)'; }}
                      onBlur={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.14)'; e.currentTarget.style.boxShadow = 'none'; }}
                    />
                  </div>
                  <div>
                    <label style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 7, letterSpacing: 0.5 }}>Email Address</label>
                    <input
                      style={inp} type="email" placeholder="your@email.com" value={form.email} required
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      onFocus={e => { e.currentTarget.style.borderColor = '#c9a227'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(201,162,39,0.18), 0 0 12px rgba(201,162,39,0.1)'; }}
                      onBlur={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.14)'; e.currentTarget.style.boxShadow = 'none'; }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 7, letterSpacing: 0.5 }}>Subject</label>
                  <input
                    style={inp} placeholder="Internship / Collaboration / Query" value={form.subject} required
                    onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                    onFocus={e => e.currentTarget.style.borderColor = '#c9a227'}
                    onBlur={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'}
                  />
                </div>

                <div>
                  <label style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 7, letterSpacing: 0.5 }}>Message</label>
                  <textarea
                    rows={6} style={{ ...inp, resize: 'vertical', lineHeight: 1.7 }}
                    placeholder="Tell me about the opportunity or your query…" value={form.message} required
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    onFocus={e => e.currentTarget.style.borderColor = '#c9a227'}
                    onBlur={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  style={{
                    padding: '16px 32px', borderRadius: 50, border: 'none',
                    cursor: status === 'sending' ? 'wait' : 'pointer',
                    background: status === 'sending'
                      ? 'rgba(201,162,39,0.5)'
                      : 'linear-gradient(135deg, #c9a227, #e6c84a)',
                    color: '#0f1f40', fontWeight: 800, fontSize: 14,
                    letterSpacing: 1.5, textTransform: 'uppercase',
                    transition: 'all 0.3s ease', width: '100%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                  }}
                  onMouseEnter={e => {
                    if (status !== 'sending') {
                      (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-3px) scale(1.02)'
                      ;(e.currentTarget as HTMLButtonElement).style.boxShadow = '0 14px 36px rgba(201,162,39,0.5)'
                    }
                  }}
                  onMouseLeave={e => {
                    ;(e.currentTarget as HTMLButtonElement).style.transform = 'none'
                    ;(e.currentTarget as HTMLButtonElement).style.boxShadow = 'none'
                  }}
                  onMouseDown={e => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(0.98)' }}
                  onMouseUp={e => { (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-3px) scale(1.02)' }}
                >
                  {status === 'sending' ? (
                    <>
                      <span style={{ display: 'inline-block', animation: 'spin 0.8s linear infinite', fontSize: 16 }}>⟳</span>
                      Sending…
                    </>
                  ) : (
                    <>Send Message <span style={{ fontSize: 18 }}>→</span></>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
