'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export function FlipCard({ image, title, text }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      style={{ width: '100%', perspective: '1500px', cursor: 'default' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setIsHovered(!isHovered)} 
    >
      <motion.div
        animate={{ rotateY: isHovered ? 180 : 0 }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        style={{ 
          width: '100%', aspectRatio: '1', position: 'relative', 
          transformStyle: 'preserve-3d' 
        }}
      >
        <div style={{ 
          position: 'absolute', inset: 0, backfaceVisibility: 'hidden',
          borderRadius: '32px', overflow: 'hidden', border: '1px solid var(--aluminium-border)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.08)'
        }}>
          <img src={image} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>

        <div style={{ 
          position: 'absolute', inset: 0, backfaceVisibility: 'hidden',
          borderRadius: '32px', background: 'linear-gradient(135deg, #F2F2F7, #E5E5EA)',
          border: '1px solid var(--aluminium-border)', display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', padding: '3rem', textAlign: 'center',
          transform: 'rotateY(180deg)', boxShadow: '0 20px 40px rgba(0,0,0,0.08)'
        }}>
          <h4 style={{ fontSize: '1.6rem', marginBottom: '1rem', color: '#1D1D1F' }}>{title}</h4>
          <p style={{ fontSize: '1.1rem', color: '#6E6E73', lineHeight: 1.6 }}>{text}</p>
        </div>
      </motion.div>
    </div>
  )
}

export function TechnicalFlipCard({ imgSrc, frontTitle1, frontTitle2, category, subtitle, description, height = '420px' }) {
  const [isFlipped, setIsFlipped] = useState(false)
  
  return (
    <div 
      style={{ perspective: '1000px', height: height, width: '100%' }}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.8, type: 'spring', bounce: 0.4 }}
        style={{ width: '100%', height: '100%', position: 'relative', transformStyle: 'preserve-3d' }}
      >
        <div style={{ position: 'absolute', width: '100%', height: '100%', backfaceVisibility: 'hidden', borderRadius: '32px', overflow: 'hidden', background: '#1c1c1e', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
          <img src={imgSrc} alt={category} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.2) 60%)' }} />
          <div style={{ position: 'absolute', bottom: '2rem', left: '2.5rem', right: '2rem', color: '#FFF' }}>
             <h4 style={{ fontSize: '0.85rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1.5rem', color: 'rgba(255,255,255,0.7)', fontWeight: 700 }}>{category}</h4>
             
             <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', marginBottom: '1rem' }}>
                <span style={{ fontSize: '1.3rem', fontWeight: 500, color: '#E5E5EA' }}>{frontTitle1}</span>
                <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#FF3B30', fontStyle: 'italic' }}>VS</span>
                <span style={{ fontSize: '1.5rem', fontWeight: 700 }}>{frontTitle2}</span>
             </div>
             
             <div style={{ marginTop: '0.5rem', fontSize: '0.95rem', opacity: 0.8, letterSpacing: '0.05em', color: '#D1D1D6' }}>{subtitle}</div>
          </div>
        </div>

        <div style={{ position: 'absolute', width: '100%', height: '100%', backfaceVisibility: 'hidden', borderRadius: '32px', background: 'linear-gradient(145deg, #FFFFFF, #F2F2F7)', border: '1px solid var(--aluminium-border)', boxShadow: '0 20px 40px rgba(0,0,0,0.05)', padding: '3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', transform: 'rotateY(180deg)' }}>
            <h3 style={{ fontSize: '1.6rem', marginBottom: '1rem', fontWeight: 700, color: '#1D1D1F', letterSpacing: '-0.02em', textTransform: 'uppercase' }}>{category}</h3>
            <p style={{ color: '#6E6E73', lineHeight: 1.6, fontSize: '1.05rem', fontWeight: 500 }}>{description}</p>
        </div>
      </motion.div>
    </div>
  )
}
