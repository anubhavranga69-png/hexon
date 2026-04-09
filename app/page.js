'use client'

import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

const ASSETS = {
  logo: 'https://hexon.world/assets/hexon-logo.png',
  hero: 'https://hexon.world/assets/index/slide1.webp',
  kitchen1: 'https://hexon.world/assets/hero/kitchen-hero.webp',
  kitchen2: 'https://hexon.world/assets/hero/wardrobe-hero.webp',
  kitchen3: 'https://hexon.world/assets/hero/tv-hero.webp',
  about: 'https://hexon.world/assets/index/about-graphic.webp',
  wooden: 'https://hexon.world/assets/index/wooden.webp',
  matte: 'https://hexon.world/assets/index/matte.webp',
  gloss: 'https://hexon.world/assets/index/gloss.webp',
}

export default function Home() {


  return (
    <main style={{ backgroundColor: 'var(--bg-primary)', position: 'relative' }}>
      <Navbar />
      
      {/* ── Section: Cinematic Assembling Hero (Iron Man Style) ── */}
      <CinematicHero />

      {/* ── Section: Exploded View (Replaced with Floating Honeycomb Frame Scroll) ── */}
      <FloatingHoneycombSection />

      {/* ── Section: Applications & Gallery (With Technical Flip Cards) ── */}
      <section id="products" style={{ padding: '8rem 0', backgroundColor: 'var(--bg-primary)', position: 'relative' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
            <h2 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', letterSpacing: '-0.03em' }}>Flawless Execution</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
              From expansive modular kitchens to sleek luxury wardrobes, see how Hexon aluminium panels transform architectural visions into reality.
            </p>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <TechnicalFlipCard 
               imgSrc={ASSETS.kitchen1}
               category="TERMITE"
               frontTitle1="Conventional Wood"
               frontTitle2="Hexon Honeycomb"
               subtitle="Modern Aluminium Kitchen"
               description="Unlike Wood, termite-proof by design. Hexon aluminium honeycomb kitchens are completely immune to termites. With no organic core to feed on, the structure remains untouched year after year—eliminating chemical treatments, recurring maintenance, and long-term damage risks. This is permanent protection, engineered into the material itself."
               height="70vh"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '6rem' }}>
            <TechnicalFlipCard 
               imgSrc={ASSETS.kitchen2}
               category="SWELLING"
               frontTitle1="Hexon Honeycomb"
               frontTitle2="Conventional Wood"
               subtitle="Precision Kitchen Cabinetry"
               description="No Water Swelling. No Warping. Ever. Water exposure causes traditional cabinets to swell, bend, and lose alignment over time. Hexon aluminium honeycomb panels are dimensionally stable and non-absorbent, ensuring zero swelling even in high-humidity kitchen environments. Your cabinet lines stay sharp, doors stay true, and finishes stay flawless."
               height="400px"
            />
            <TechnicalFlipCard 
               imgSrc={ASSETS.kitchen3}
               category="CORROSION"
               frontTitle1="Conventional Wood"
               frontTitle2="Hexon Honeycomb"
               subtitle="Premium Modular Kitchen"
               description="Engineered to Resist Corrosion. Hexon aluminium honeycomb cabinets feature corrosion-resistant aluminium skins that withstand moisture, steam, and daily kitchen exposure. This built-in protection prevents rusting, surface degradation, and structural weakening—ensuring lasting performance and a clean, refined finish for years to come."
               height="400px"
            />
          </div>

          {/* Finishes Showcase */}
          <div style={{ padding: '5rem', backgroundColor: '#FFFFFF', borderRadius: '32px', border: '1px solid var(--aluminium-border)' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <h3 style={{ fontSize: '2.5rem', marginBottom: '1rem', letterSpacing: '-0.02em' }}>Available Finishes</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>Unlimited aesthetic possibilities with high-performance coatings.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem' }}>
              <FlipCard 
                image={ASSETS.wooden} 
                title="Premium Woodgrain" 
                text="The elegance of wood, fused with aluminium honeycomb technology. Warmth without compromise." 
              />
              <FlipCard 
                image={ASSETS.matte} 
                title="Sleek Matte" 
                text="Soft-touch matte finish for a minimal, elegant and contemporary look. Smooth. Subtle." 
              />
              <FlipCard 
                image={ASSETS.gloss} 
                title="High Gloss" 
                text="Mirror-like high gloss finish for a bold, premium statement in any space. High impact." 
              />
            </div>
          </div>
        </div>
      </section>





      <Footer />
    </main>
  )
}

/* ── Cinematic Scroll Sequence Hero ── */
function CinematicHero() {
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
    
    // Load Folder 1 (64 frames)
    for (let i = 1; i <= 64; i++) {
        const img = new Image()
        img.src = `/hexon frames/1/Damaged_kitchen_transforms_202604100046_${i.toString().padStart(3, '0')}.png`
        loadedImages.push(img)
    }
    
    // Load Folder 2 (80 frames for full smoothness)
    for (let i = 1; i <= 80; i++) {
        const img = new Image()
        img.src = `/hexon frames/2/Damaged_kitchen_transforms_202604100048_${i.toString().padStart(3, '0')}.png`
        loadedImages.push(img)
    }
    
    setImages(loadedImages)
  }, [])

  // Draw initial frame if page loaded at top
  useEffect(() => {
    if (images.length > 0 && canvasRef.current) {
        const context = canvasRef.current.getContext('2d')
        const img = images[0]
        img.onload = () => {
            canvasRef.current.width = img.width
            canvasRef.current.height = img.height
            context.drawImage(img, 0, 0)
        }
        // In case it's already complete
        if (img.complete) {
            canvasRef.current.width = img.width
            canvasRef.current.height = img.height
            context.drawImage(img, 0, 0)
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

/* ── Floating Honeycomb Scroll Section ── */
function FloatingHoneycombSection() {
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
    
    // The Floating honeycomb folder has 32 frames
    for (let i = 1; i <= 32; i++) {
        const img = new Image()
        img.src = `/hexon frames/floating/Aluminium_honeycomb_floating_202604100126_${i.toString().padStart(3, '0')}.png`
        loadedImages.push(img)
    }
    
    setImages(loadedImages)
  }, [])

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

  // Fade out text at the very end of the section, not during the expansion
  const textOpacity = useTransform(scrollYProgress, [0.85, 0.95], [1, 0])

  return (
    <section ref={containerRef} style={{ height: '350vh', position: 'relative' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', backgroundColor: '#F9F9FB', display: 'flex', alignItems: 'center' }}>
        
        {/* Dynamic Canvas Container (Placed BEHIND text) */}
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
            {/* Subtle overlay to improve background readibility */}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(0,0,0,0.1))' }} />
        </motion.div>

        {/* Text Section (Left side, layered ON TOP) */}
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



/* ── Interactive Finishes Flip Card ── */
function FlipCard({ image, title, text }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      style={{ width: '100%', perspective: '1500px', cursor: 'default' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setIsHovered(!isHovered)} // Mobile support
    >
      <motion.div
        animate={{ rotateY: isHovered ? 180 : 0 }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        style={{ 
          width: '100%', aspectRatio: '1', position: 'relative', 
          transformStyle: 'preserve-3d' 
        }}
      >
        {/* Front Face (Image Only) */}
        <div style={{ 
          position: 'absolute', inset: 0, backfaceVisibility: 'hidden',
          borderRadius: '32px', overflow: 'hidden', border: '1px solid var(--aluminium-border)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.08)'
        }}>
          <img src={image} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>

        {/* Back Face (Info Only) */}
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

/* ── Continuous Auto Loop Animation ── */


/* ── Technical Flip Card (VS Comparison) ── */
function TechnicalFlipCard({ imgSrc, frontTitle1, frontTitle2, category, subtitle, description, height = '420px' }) {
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
        {/* Front Face (VS Image Card) */}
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

        {/* Back Face (Details Text) */}
        <div style={{ position: 'absolute', width: '100%', height: '100%', backfaceVisibility: 'hidden', borderRadius: '32px', background: 'linear-gradient(145deg, #FFFFFF, #F2F2F7)', border: '1px solid var(--aluminium-border)', boxShadow: '0 20px 40px rgba(0,0,0,0.05)', padding: '3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', transform: 'rotateY(180deg)' }}>
            <h3 style={{ fontSize: '1.6rem', marginBottom: '1rem', fontWeight: 700, color: '#1D1D1F', letterSpacing: '-0.02em', textTransform: 'uppercase' }}>{category}</h3>
            <p style={{ color: '#6E6E73', lineHeight: 1.6, fontSize: '1.05rem', fontWeight: 500 }}>{description}</p>
        </div>
      </motion.div>
    </div>
  )
}
