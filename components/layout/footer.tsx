import Link from 'next/link'

const navItems = ['About', 'Experience', 'Achievements', 'Publications', 'Blog', 'Contact']

export function Footer() {
  return (
    <footer style={{ background: '#070e1f', color: 'rgba(255,255,255,0.7)', padding: '60px 0 30px' }}>
      <style>{`
        .footer-link { color: rgba(255,255,255,0.65) !important; font-size: 14px; text-decoration: none; transition: color 0.2s; }
        .footer-link:hover { color: #c9a227 !important; }
      `}</style>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 2rem' }}>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 40, paddingBottom: 48, borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <div style={{
                width: 38, height: 38, borderRadius: 6,
                background: 'linear-gradient(135deg, #c9a227, #e6c84a)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-playfair)', fontWeight: 800, fontSize: 16, color: '#0f1f40',
              }}>HN</div>
              <div>
                <div style={{ fontFamily: 'var(--font-playfair)', fontWeight: 700, fontSize: 15, color: '#ffffff' }}>
                  Hasnane Nawaz
                </div>
                <div style={{ fontSize: 10, color: '#c9a227', letterSpacing: 2, textTransform: 'uppercase' }}>
                  Legal Professional
                </div>
              </div>
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.7, maxWidth: 260 }}>
              4th Year BA LLB Student · Moot Court Champion · Published Legal Author
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 style={{ color: '#c9a227', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', fontWeight: 700, marginBottom: 16 }}>
              Navigation
            </h4>
            {navItems.map(item => (
              <div key={item} style={{ marginBottom: 10 }}>
                <Link
                  href={item === 'Blog' ? '/blog' : `#${item.toLowerCase()}`}
                  className="footer-link"
                >
                  {item}
                </Link>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: '#c9a227', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', fontWeight: 700, marginBottom: 16 }}>
              Contact
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <a href="mailto:hasnanenawaz@gmail.com" className="footer-link">
                hasnanenawaz@gmail.com
              </a>
              <span style={{ fontSize: 13 }}>Durg, Chhattisgarh, India</span>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          paddingTop: 24, flexWrap: 'wrap', gap: 12,
        }}>
          <p style={{ fontSize: 12 }}>
            © {new Date().getFullYear()} Hasnane Nawaz. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: 20 }}>
            <span style={{ fontSize: 12, color: '#c9a227' }}>BA LLB · Durg, Chhattisgarh</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
