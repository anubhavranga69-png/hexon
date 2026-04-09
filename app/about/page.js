'use client'

import { motion } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

/* ── AutoLoop Animation Helper ── */
function AutoLoopAnimation() {
  const canvasRef = useRef(null)
  const [images, setImages] = useState([])
  const frameRef = useRef(0)
  const animationRef = useRef(null)

  useEffect(() => {
    const loadedImages = []
    // The Aluminium panel assembly folder has 64 frames
    for (let i = 1; i <= 64; i++) {
        const img = new Image()
        img.src = `/hexon frames/assembly/Aluminium_panel_assembly_202604100107_${i.toString().padStart(3, '0')}.png`
        loadedImages.push(img)
    }
    setImages(loadedImages)
  }, [])

  useEffect(() => {
    if (images.length === 0 || !canvasRef.current) return
    
    const context = canvasRef.current.getContext('2d')
    const totalFrames = images.length
    
    let lastTime = 0;
    const fps = 24; // Keeping it cinematic
    const interval = 1000 / fps;

    const render = (time) => {
       animationRef.current = requestAnimationFrame(render)
       if (time - lastTime < interval) return;
       lastTime = time;

       const img = images[frameRef.current]
       if (img && img.complete) {
         if (canvasRef.current.width !== img.width) {
            canvasRef.current.width = img.width
            canvasRef.current.height = img.height
         }
         context.drawImage(img, 0, 0)
       }
       
       frameRef.current = (frameRef.current + 1) % totalFrames
    }
    
    // Ensure the first frame renders immediately assuming the image is ready
    if (images[0].complete) {
      canvasRef.current.width = images[0].width
      canvasRef.current.height = images[0].height
      context.drawImage(images[0], 0, 0)
    }
    
    animationRef.current = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(animationRef.current)
    }
  }, [images])

  return (
    <canvas 
      ref={canvasRef} 
      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
    />
  )
}

export default function AboutPage() {
  return (
    <main style={{ backgroundColor: 'var(--bg-primary)', position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <section style={{ padding: '12rem 0 8rem 0', backgroundColor: '#FFFFFF', flexGrow: 1 }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '5rem', alignItems: 'center' }}>
            <motion.div 
              initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}
            >
              <h2 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', color: '#1C1C1E', letterSpacing: '-0.03em', lineHeight: 1.05, fontWeight: 700 }}>
                Founded in 2025. <br/>
                <span style={{ color: '#86868B', fontSize: '2.5rem' }}>Mastering honeycomb technology.</span>
              </h2>
              <p style={{ fontSize: '1.15rem', color: '#636366', lineHeight: 1.6, marginBottom: '3rem' }}>
                Hexon Industries LLP specializes in high-performance aluminium honeycomb solutions for architectural, interior, and industrial applications. We deliver lightweight, high-strength space solutions engineered exactly for modern demands.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                
                {/* What We Do */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }} style={{ display: 'flex', gap: '1.5rem' }}>
                  <div style={{ width: '4px', borderRadius: '2px', background: 'var(--text-primary)', flexShrink: 0 }} />
                  <div>
                    <h4 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.5rem', color: '#1C1C1E', letterSpacing: '-0.01em' }}>What We Do</h4>
                    <p style={{ color: '#636366', fontSize: '1.05rem', lineHeight: 1.6 }}>
                      We specialize in sourcing, processing and supplying precision-cut aluminium honeycomb panels engineered for durability, flatness, and performance. Our approach fundamentally combines material efficiency, precision processing, and application-driven design.
                    </p>
                  </div>
                </motion.div>

                {/* Unique Selling Point */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} style={{ display: 'flex', gap: '1.5rem' }}>
                  <div style={{ width: '4px', borderRadius: '2px', background: '#FF3B30', flexShrink: 0 }} />
                  <div>
                    <h4 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.5rem', color: '#1C1C1E', letterSpacing: '-0.01em' }}>Our Unique Selling Point</h4>
                    <p style={{ color: '#636366', fontSize: '1.05rem', lineHeight: 1.6 }}>
                      We employ special high-end machinery—including advanced router machines, dual pot edge banders, and six side drill machines—to manufacture finished panels ready for instant fabrication. <br /><br />
                      <span style={{ fontWeight: 600, color: '#1C1C1E' }}>The PLUS point: WE MANUFACTURE IT ALL IN INDIA</span>, ensuring we deliver significantly faster than all international competitors.
                    </p>
                  </div>
                </motion.div>

              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}
              style={{ position: 'relative', height: '700px', borderRadius: '40px', overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.08)' }}
            >
              <AutoLoopAnimation />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 40%)', pointerEvents: 'none' }} />
              <div style={{ position: 'absolute', bottom: '2.5rem', left: '2.5rem', right: '2.5rem', pointerEvents: 'none' }}>
                  <h3 style={{ color: '#FFF', fontSize: '1.8rem', fontWeight: 600, marginBottom: '0.5rem', letterSpacing: '-0.02em' }}>Precision Automation</h3>
                  <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem', lineHeight: 1.5 }}>Our state-of-the-art facility operating at perfectly engineered tolerances.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
