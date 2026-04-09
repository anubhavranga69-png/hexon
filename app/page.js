'use client'

import dynamic from 'next/dynamic'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { TechnicalFlipCard, FlipCard } from './components/ProductCards'

// PRIORITY 1: Cinematic Hero (Still dynamic for cleaner code, but loaded early)
const CinematicHero = dynamic(() => import('./components/CinematicHero'), { 
  ssr: false,
  loading: () => <div style={{ height: '100vh', backgroundColor: '#000' }} /> 
})

// PRIORITY 2: Sections below the fold (Lazy loaded on scroll)
const FloatingHoneycombSection = dynamic(() => import('./components/FloatingHoneycombSection'), { 
  ssr: false 
})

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
      
      {/* ── Section: Cinematic Assembling Hero (Priority 1) ── */}
      <CinematicHero />

      {/* ── Section: Floating Honeycomb (Lazy Loaded) ── */}
      <FloatingHoneycombSection />

      {/* ── Section: Applications & Gallery ── */}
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
