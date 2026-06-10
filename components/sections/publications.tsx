'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const publications = [
  {
    type: 'Research Paper',
    icon: '📄',
    title: 'AI-Powered Legal Aid: Expanding Access to Justice or Reinforcing Inequality',
    platform: 'Recent Publication',
    desc: 'A comprehensive research paper examining whether AI in legal systems democratises access to justice or deepens the digital divide for marginalized communities.',
    tags: ['AI & Law', 'Access to Justice', 'Technology'],
    featured: true,
  },
  {
    type: 'Article',
    icon: '✍',
    title: 'The Fintech Frontier: Navigating the Legal Landscape for Financial Innovation',
    platform: 'Dailyhunt',
    desc: 'An in-depth analysis of regulatory challenges and legal frameworks governing fintech disruption in India.',
    tags: ['Fintech', 'Financial Law', 'Regulation'],
    link: '#',
    featured: false,
  },
  {
    type: 'Article',
    icon: '🔐',
    title: 'Cybercrime in the Digital Age: Legal Perspectives & Challenges',
    platform: 'Dailyhunt',
    desc: 'Exploring the evolving landscape of cybercrime legislation and enforcement challenges in the Indian legal framework.',
    tags: ['Cybercrime', 'IT Act', 'Digital Law'],
    link: '#',
    featured: false,
  },
  {
    type: 'Article',
    icon: '🎭',
    title: 'Deepfakes and the Law: Navigating a New Digital Threat',
    platform: 'Dailyhunt',
    desc: 'A legal analysis of deepfake technology — its implications for privacy, defamation, and the need for updated legislation.',
    tags: ['Deepfakes', 'Privacy Law', 'AI Ethics'],
    link: '#',
    featured: false,
  },
]

export function Publications() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="publications" style={{ background: '#0a1830', padding: '100px 0' }}>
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
            Written Works
          </p>
          <h2 style={{ fontFamily: 'var(--font-playfair)', fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 800, color: '#ffffff' }}>
            Publications
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 16, marginTop: 12 }}>
            Exploring law at the frontier of technology, justice, and society
          </p>
        </motion.div>

        {/* Featured publication */}
        <motion.div
          initial={{ opacity: 0, y: 36 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', stiffness: 75, damping: 18, delay: 0.1 }}
          style={{
            background: 'rgba(201,162,39,0.08)', border: '2px solid rgba(201,162,39,0.4)',
            borderRadius: 20, padding: '40px 44px', marginBottom: 32,
            position: 'relative', overflow: 'hidden',
          }}
        >
          <div style={{
            position: 'absolute', top: 0, right: 0,
            background: 'linear-gradient(135deg, #c9a227, #e6c84a)',
            color: '#0f1f40', padding: '8px 20px',
            borderBottomLeftRadius: 16, fontSize: 11, fontWeight: 800,
            letterSpacing: 1, textTransform: 'uppercase',
          }}>
            ★ Featured
          </div>

          <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <span style={{ fontSize: 48 }}>📄</span>
            <div style={{ flex: 1 }}>
              <div style={{ color: '#c9a227', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', fontWeight: 700, marginBottom: 8 }}>
                Research Paper
              </div>
              <h3 style={{
                fontFamily: 'var(--font-playfair)', fontSize: 'clamp(18px, 2.5vw, 26px)',
                fontWeight: 800, color: '#ffffff', marginBottom: 14, lineHeight: 1.35,
              }}>
                AI-Powered Legal Aid: Expanding Access to Justice or Reinforcing Inequality
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 15, lineHeight: 1.75, marginBottom: 20 }}>
                A comprehensive research paper examining whether AI in legal systems democratises access to justice or
                deepens the digital divide for marginalized communities. Analysing real-world AI legal tools, bias in
                algorithms, and policy recommendations for equitable implementation.
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['AI & Law', 'Access to Justice', 'Technology', 'Legal Policy'].map(tag => (
                  <span key={tag} style={{
                    background: 'rgba(201,162,39,0.15)', border: '1px solid rgba(201,162,39,0.35)',
                    color: '#c9a227', padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 600,
                  }}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Other publications grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          {publications.slice(1).map((pub, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ type: 'spring', stiffness: 85, damping: 18, delay: 0.15 + i * 0.08 }}
              style={{
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 16, padding: '28px',
                transition: 'background 0.3s, border-color 0.3s, transform 0.3s',
                cursor: 'default',
              }}
              whileHover={{ y: -4, borderColor: 'rgba(201,162,39,0.35)' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <span style={{ fontSize: 32 }}>{pub.icon}</span>
                <span style={{
                  background: 'rgba(201,162,39,0.12)', color: '#c9a227',
                  border: '1px solid rgba(201,162,39,0.3)',
                  padding: '3px 10px', borderRadius: 20, fontSize: 10, fontWeight: 700,
                }}>
                  {pub.type}
                </span>
              </div>
              <h3 style={{
                fontFamily: 'var(--font-playfair)', fontSize: 17, fontWeight: 700,
                color: '#ffffff', marginBottom: 8, lineHeight: 1.4,
              }}>
                {pub.title}
              </h3>
              <div style={{ color: '#c9a227', fontSize: 12, fontWeight: 600, marginBottom: 10 }}>
                Published on {pub.platform}
              </div>
              <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 13, lineHeight: 1.65, marginBottom: 14 }}>
                {pub.desc}
              </p>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {pub.tags.map(tag => (
                  <span key={tag} style={{
                    background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.5)',
                    padding: '3px 10px', borderRadius: 20, fontSize: 10, fontWeight: 600,
                  }}>{tag}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dailyhunt credit */}
        <motion.p
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          style={{ textAlign: 'center', marginTop: 40, color: 'rgba(255,255,255,0.3)', fontSize: 13 }}
        >
          Articles published on Dailyhunt — India&apos;s leading news platform
        </motion.p>
      </div>
    </section>
  )
}
