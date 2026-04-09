'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 1000,
        padding: scrolled ? '1rem 0' : '2rem 0',
        transition: 'var(--transition-smooth)',
        backgroundColor: scrolled ? 'rgba(250, 249, 246, 0.8)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(210, 210, 215, 0.3)' : 'none'
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <img src="https://hexon.world/assets/hexon-logo.png" alt="Hexon Logo" style={{ height: '32px' }} />
        </a>

        <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }} className="nav-links">
          {['About', 'Products'].map((item) => {
            const dest = (item === 'About' || item === 'Products') ? `/${item.toLowerCase()}` : `/#${item.toLowerCase()}`
            return (
              <a 
                key={item} 
                href={dest} 
                style={{ 
                  textDecoration: 'none', 
                  color: 'var(--text-primary)', 
                  fontSize: '0.9rem', 
                  fontWeight: 500,
                  transition: 'var(--transition-smooth)'
                }}
                onMouseEnter={(e) => e.target.style.opacity = '0.6'}
                onMouseLeave={(e) => e.target.style.opacity = '1'}
              >
                {item}
              </a>
            )
          })}
          <a href="/contact" className="btn-primary" style={{ padding: '8px 20px', fontSize: '0.85rem' }}>Contact Us</a>
        </div>

        {/* Mobile Toggle would go here in a production app */}
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
        }
      `}</style>
    </nav>
  )
}
