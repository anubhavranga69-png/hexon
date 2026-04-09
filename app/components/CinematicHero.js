'use client'

import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'

export default function CinematicHero() {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  // Preload images into memory
  const [images, setImages] = useState([])
  
  useEffect(() => {
    const loadedImages = []
    
    // PRIORITY: Load Folder 1 (64 frames) first
    const loadFolder1 = () => {
      for (let i = 1; i <= 64; i++) {
          const img = new Image()
          img.src = `/hexon frames/1/Damaged_kitchen_transforms_202604100046_${i.toString().padStart(3, '0')}.png`
          loadedImages.push(img)
      }
      setImages([...loadedImages])
    }

    // Delay Folder 2 (80 frames) to prioritize initial load
    const loadFolder2 = () => {
      for (let i = 1; i <= 80; i++) {
          const img = new Image()
          img.src = `/hexon frames/2/Damaged_kitchen_transforms_202604100048_${i.toString().padStart(3, '0')}.png`
          loadedImages.push(img)
      }
      setImages([...loadedImages])
    }

    loadFolder1()
    // Stagger folder 2 loading by 2 seconds or after a short delay
    const timer = setTimeout(loadFolder2, 2000)
    
    return () => clearTimeout(timer)
  }, [])

  // Draw initial frame if page loaded at top
  useEffect(() => {
    if (images.length > 0 && canvasRef.current) {
        const context = canvasRef.current.getContext('2d')
        const img = images[0]
        if (img.complete) {
            canvasRef.current.width = img.width
            canvasRef.current.height = img.height
            context.drawImage(img, 0, 0)
        } else {
            img.onload = () => {
                canvasRef.current.width = img.width
                canvasRef.current.height = img.height
                context.drawImage(img, 0, 0)
            }
        }
    }
  }, [images])

  // Draw appropriate frame on scroll
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (images.length === 0 || !canvasRef.current) return
    
    const context = canvasRef.current.getContext('2d')
    const frameIndex = Math.min(Math.floor(latest * (images.length - 1)), images.length - 1)
    const img = images[frameIndex]
    
    if (img && img.complete) {
      canvasRef.current.width = img.width
      canvasRef.current.height = img.height
      context.drawImage(img, 0, 0)
    }
  })

  // Hookable Text Overlays
  const title1Opacity = useTransform(scrollYProgress, [0, 0.1, 0.25, 0.35], [1, 1, 1, 0])
  const title1Y = useTransform(scrollYProgress, [0, 0.1], [0, -30])

  const title2Opacity = useTransform(scrollYProgress, [0.4, 0.5, 0.8, 0.9], [0, 1, 1, 0])
  const title2Y = useTransform(scrollYProgress, [0.4, 0.5], [30, 0])

  return (
    <section ref={containerRef} style={{ height: '500vh', position: 'relative', backgroundColor: '#000' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        
        {/* The Frame Canvas */}
        <canvas 
          ref={canvasRef} 
          style={{ width: '100vw', height: '100vh', objectFit: 'cover' }} 
        />
        
        {/* The Text hook 1 */}
        <motion.div style={{ position: 'absolute', zIndex: 50, textAlign: 'center', opacity: title1Opacity, y: title1Y, color: '#FFF' }}>
          <span style={{ 
            display: 'inline-block', padding: '8px 20px', borderRadius: '980px', 
            border: '1px solid rgba(255,255,255,0.3)', fontSize: '0.8rem', fontWeight: 700,
            textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '2rem',
            background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)'
          }}>
            The Hexon Standard
          </span>
          <h1 style={{ fontSize: 'calc(3.5rem + 4vw)', lineHeight: 0.95, letterSpacing: '-0.04em' }}>
            Transforming <br />
            Spaces.
          </h1>
        </motion.div>

        {/* The Text hook 2 */}
        <motion.div style={{ position: 'absolute', zIndex: 50, textAlign: 'center', opacity: title2Opacity, y: title2Y, color: '#FFF' }}>
          <h1 style={{ fontSize: 'calc(3.5rem + 4vw)', lineHeight: 0.95, letterSpacing: '-0.04em' }}>
            Engineered <br />
            for Eternity.
          </h1>
          <p style={{ marginTop: '2rem', fontSize: '1.2rem', opacity: 0.9, fontWeight: 500, maxWidth: '600px', margin: '2rem auto 0 auto' }}>
            Seamless aluminium honeycomb integration, breathing new life into damaged structural environments.
          </p>
        </motion.div>

      </div>
    </section>
  )
}
