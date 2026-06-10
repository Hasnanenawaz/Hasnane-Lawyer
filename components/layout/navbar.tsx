'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

const links = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#publications', label: 'Publications' },
  { href: '#skills', label: 'Skills' },
  { href: '/blog', label: 'Blog' },
  { href: '#contact', label: 'Contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        transition: 'all 0.4s ease',
        background: scrolled ? 'rgba(15,31,64,0.97)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(201,162,39,0.2)' : 'none',
      }}
    >
      <style>{`
        .nav-link {
          color: rgba(255,255,255,0.75); font-size: 13px; font-weight: 500;
          text-decoration: none; padding: 6px 4px; border-radius: 0;
          letter-spacing: 0.5px; transition: color 0.25s;
          display: inline-block; position: relative;
        }
        .nav-link::after {
          content: ''; position: absolute; left: 0; bottom: -2px;
          width: 0; height: 2px;
          background: linear-gradient(90deg, #c9a227, #e6c84a);
          border-radius: 2px; transition: width 0.28s cubic-bezier(0.4,0,0.2,1);
        }
        .nav-link:hover { color: #e6c84a !important; }
        .nav-link:hover::after { width: 100%; }
        .hire-btn {
          margin-left: 12px; padding: 8px 22px; border-radius: 50px;
          background: linear-gradient(135deg, #c9a227, #e6c84a);
          color: #0f1f40 !important; font-weight: 700; font-size: 12px;
          letter-spacing: 1px; text-transform: uppercase; text-decoration: none;
          transition: transform 0.25s, box-shadow 0.25s; display: inline-block;
        }
        .hire-btn:hover { transform: translateY(-2px) scale(1.04); box-shadow: 0 8px 24px rgba(201,162,39,0.45); }
        .hire-btn:active { transform: scale(0.97); }
        .mobile-link {
          display: block; color: rgba(255,255,255,0.85);
          font-size: 15px; font-weight: 500; padding: 12px 0;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          text-decoration: none; transition: color 0.2s, padding-left 0.2s;
        }
        .mobile-link:hover { color: #e6c84a; padding-left: 8px; }
        @media (min-width: 768px) { .nav-desktop { display: flex !important; } .hamburger { display: none !important; } }
        @media (max-width: 767px) { .nav-desktop { display: none !important; } .hamburger { display: flex !important; } }
      `}</style>

      <div style={{
        maxWidth: 1280, margin: '0 auto', padding: '0 2rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 70,
      }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: 'none' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 6,
              background: 'linear-gradient(135deg, #c9a227, #e6c84a)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-playfair)', fontWeight: 800, fontSize: 16, color: '#0f1f40',
            }}>HN</div>
            <div>
              <div style={{ fontFamily: 'var(--font-playfair)', fontWeight: 700, fontSize: 15, color: '#ffffff', lineHeight: 1 }}>
                Hasnane Nawaz
              </div>
              <div style={{ fontSize: 10, color: 'rgba(201,162,39,0.8)', letterSpacing: 2, textTransform: 'uppercase', marginTop: 2 }}>
                Legal Professional
              </div>
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="nav-desktop" style={{ alignItems: 'center', gap: 24, display: 'none' }}>
          {links.map(l => (
            <Link key={l.href} href={l.href} className="nav-link">
              {l.label}
            </Link>
          ))}
          <a href="mailto:hasnanenawaz@gmail.com" className="hire-btn">
            Hire Me
          </a>
        </nav>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(v => !v)}
          className="hamburger"
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            flexDirection: 'column', gap: 5, padding: 8, display: 'none',
          }}
        >
          {[0, 1, 2].map(i => (
            <span key={i} style={{
              display: 'block', width: 24, height: 2,
              background: '#c9a227', borderRadius: 2,
            }} />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          background: 'rgba(15,31,64,0.98)', backdropFilter: 'blur(16px)',
          padding: '20px 2rem 30px', borderTop: '1px solid rgba(201,162,39,0.2)',
        }}>
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className="mobile-link"
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <a
            href="mailto:hasnanenawaz@gmail.com"
            style={{
              display: 'block', marginTop: 20, textAlign: 'center',
              padding: '14px', borderRadius: 8,
              background: 'linear-gradient(135deg, #c9a227, #e6c84a)',
              color: '#0f1f40', fontWeight: 700, fontSize: 13,
              letterSpacing: 1, textTransform: 'uppercase', textDecoration: 'none',
            }}
          >
            Hire Me
          </a>
        </div>
      )}
    </header>
  )
}
