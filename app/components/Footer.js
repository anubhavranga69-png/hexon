export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#FFFFFF', padding: '6rem 0 3rem', borderTop: '1px solid var(--aluminium-border)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '4rem', marginBottom: '4rem' }}>
          <div>
            <img src="https://hexon.world/assets/hexon-logo.png" alt="Hexon Logo" style={{ height: '30px', marginBottom: '1.5rem', opacity: 0.8 }} />
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7 }}>
              Redefining structural excellence through aerospace-grade aluminium honeycomb technology.
            </p>
          </div>
          
          <div>
            <h4 style={{ fontSize: '1rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Solutions</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {['Kitchen Cabinets', 'Wardrobes', 'Wall Paneling', 'Stable Doors', 'Commercial Facades'].map(item => (
                <li key={item} style={{ marginBottom: '0.75rem' }}>
                  <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem' }}>{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '1rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Company</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.75rem' }}>
                <a href="/about" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem' }}>Our Story</a>
              </li>
              <li style={{ marginBottom: '0.75rem' }}>
                <a href="/products" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem' }}>Products</a>
              </li>
              <li style={{ marginBottom: '0.75rem' }}>
                <a href="/contact" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem' }}>Contact</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '1rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Connect</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
              info@hexon.world
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Rajkot, Gujarat, India
            </p>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #F2F2F7', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', color: '#8E8E93', fontSize: '0.8rem' }}>
          <p>© {new Date().getFullYear()} Hexon Industries LLP. Design for eternity.</p>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy Policy</a>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
