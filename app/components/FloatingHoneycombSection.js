'use client'

import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'

export default function FloatingHoneycombSection() {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const [isInView, setIsInView] = useState(false)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  // Preload images into memory ONLY when component is near view
  const [images, setImages] = useState([])
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          observer.disconnect()
        }
      },
      { rootMargin: '1000px' } // Start loading when 1000px away
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isInView) return

    const loadedImages = []
    
    // The Floating honeycomb folder has 32 frames
    for (let i = 1; i <= 32; i++) {
        const img = new Image()
        img.src = `/hexon frames/floating/Aluminium_honeycomb_floating_202604100126_${i.toString().padStart(3, '0')}.png`
        loadedImages.push(img)
    }
    
    setImages(loadedImages)
  }, [isInView])

  // Draw initial frame
  useEffect(() => {
    if (images.length > 0 && canvasRef.current) {
        const context = canvasRef.current.getContext('2d')
        if (images[0].complete) {
            canvasRef.current.width = images[0].width
            canvasRef.current.height = images[0].height
            context.drawImage(images[0], 0, 0)
        } else {
            images[0].onload = () => {
                canvasRef.current.width = images[0].width
                canvasRef.current.height = images[0].height
                context.drawImage(images[0], 0, 0)
            }
        }
    }
  }, [images])

  // Scrub frame on scroll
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

  // Animation values to handle "small box on right" expanding to "full background"
  const boxWidth = useTransform(scrollYProgress, [0.3, 0.7], ["35vw", "100vw"])
  const boxHeight = useTransform(scrollYProgress, [0.3, 0.7], ["45vh", "100vh"])
  // Starts on the right side of the screen, ends at top-left 0,0
  const boxLeft = useTransform(scrollYProgress, [0.3, 0.7], ["60vw", "0vw"])
  const boxTop = useTransform(scrollYProgress, [0.3, 0.7], ["27.5vh", "0vh"])
  const boxRadius = useTransform(scrollYProgress, [0.3, 0.7], ["32px", "0px"])

  // Fade out text at the very end of the section
  const textOpacity = useTransform(scrollYProgress, [0.85, 0.95], [1, 0])

  return (
    <section ref={containerRef} style={{ height: '350vh', position: 'relative' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', backgroundColor: '#F9F9FB', display: 'flex', alignItems: 'center' }}>
        
        {/* Dynamic Canvas Container */}
        <motion.div style={{ 
            position: 'absolute', 
            zIndex: 1,
            top: boxTop, 
            left: boxLeft, 
            width: boxWidth, 
            height: boxHeight, 
            borderRadius: boxRadius,
            overflow: 'hidden',
            boxShadow: '0 20px 60px rgba(0,0,0,0.1)'
        }}>
            <canvas 
              ref={canvasRef} 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(0,0,0,0.1))' }} />
        </motion.div>

        {/* Text Section */}
        <motion.div style={{ position: 'absolute', zIndex: 10, left: '10%', opacity: textOpacity, maxWidth: '400px' }}>
           <h3 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1 }}>
             Hexagonal<br/>Integrity.
           </h3>
           <p style={{ color: 'var(--text-primary)', fontSize: '1.2rem', lineHeight: 1.6, fontWeight: 500, background: 'rgba(255,255,255,0.7)', padding: '1.2rem', borderRadius: '12px', backdropFilter: 'blur(10px)', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
             The 3D honeycomb geometry provides a strength-to-weight ratio that outperforms steel by 5X, ensuring zero sagging over decades.
           </p>
        </motion.div>

      </div>
    </section>
  )
}
