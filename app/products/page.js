'use client'

import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const PRODUCT_CATEGORIES = [
  {
    title: "Cabinets",
    description: "Lightweight yet strong aluminium honeycomb cabinets designed for kitchens, wardrobes, living spaces, and storage applications.",
    items: ["Kitchen", "Closet", "Dressing Room", "TV Cabinet", "Bathroom Cabinet", "Dining Cabinet", "Cupboard", "Bookcase", "Washing Unit", "Living Space", "Wine Rack", "Storage Rack"],
    image: "https://hexon.world/assets/products/cabinet.webp"
  },
  {
    title: "Doors",
    description: "Precision-engineered honeycomb doors offering superior flatness, stability, and seamless integration for modern interiors.",
    items: ["Kitchen Door", "Wardrobe Door", "40mm Door", "Invisible Door"],
    image: "https://hexon.world/assets/products/door.webp"
  },
  {
    title: "Wall Panels",
    description: "Architectural wall panel solutions for residential and commercial spaces with exceptional finish and durability.",
    items: ["Residential", "Commercial"],
    image: "https://hexon.world/assets/products/wall.webp"
  }
]

export default function ProductsPage() {
  return (
    <main style={{ backgroundColor: 'var(--bg-primary)', position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <section style={{ padding: '12rem 0 6rem 0', backgroundColor: '#FFFFFF' }}>
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ textAlign: 'center', marginBottom: '8rem' }}
          >
            <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem', letterSpacing: '-0.04em', fontWeight: 700 }}>Our Solutions.</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.4rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.5 }}>
              Engineered aluminium honeycomb solutions for high-performance cabinetry, precision doors, and architectural wall applications.
            </p>
          </motion.div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10rem' }}>
            {PRODUCT_CATEGORIES.map((cat, idx) => (
              <motion.div 
                key={cat.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                style={{ 
                  display: 'grid', 
                  gridTemplateColumns: idx % 2 === 0 ? '1.2fr 1fr' : '1fr 1.2fr', 
                  gap: '6rem', 
                  alignItems: 'center' 
                }}
              >
                {idx % 2 === 0 ? (
                  <>
                    <div style={{ borderRadius: '40px', overflow: 'hidden', height: '600px', boxShadow: '0 30px 60px rgba(0,0,0,0.1)' }}>
                      <img src={cat.image} alt={cat.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div>
                      <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem', fontWeight: 700 }}>{cat.title}</h2>
                      <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '3rem' }}>{cat.description}</p>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        {cat.items.map(item => (
                          <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '1rem 1.5rem', background: '#F2F2F7', borderRadius: '12px', fontSize: '1rem', fontWeight: 500, color: '#1D1D1F' }}>
                            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#D1D1D6' }} />
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem', fontWeight: 700 }}>{cat.title}</h2>
                      <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '3rem' }}>{cat.description}</p>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        {cat.items.map(item => (
                          <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '1rem 1.5rem', background: '#F2F2F7', borderRadius: '12px', fontSize: '1rem', fontWeight: 500, color: '#1D1D1F' }}>
                            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#D1D1D6' }} />
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div style={{ borderRadius: '40px', overflow: 'hidden', height: '600px', boxShadow: '0 30px 60px rgba(0,0,0,0.1)' }}>
                      <img src={cat.image} alt={cat.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
