
export default function Home() {
  return (
    <main style={{ fontFamily: 'sans-serif', minHeight: '100vh', background: '#f9f9f9' }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem', background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
        <div style={{ fontWeight: 'bold', fontSize: '1.5rem', color: '#2d3748' }}>
          Routine Builder
        </div>
        <div>
          <a href="/privacy-policy" style={{ color: '#3182ce', textDecoration: 'none', fontSize: '1rem' }}>Privacy Policy</a>
        </div>
      </nav>
      <section style={{ textAlign: 'center', marginTop: '6rem' }}>
        <h1 style={{ fontSize: '2.5rem', color: '#2d3748', marginBottom: '1rem' }}>Welcome to Routine Builder</h1>
        <p style={{ fontSize: '1.25rem', color: '#4a5568' }}>
          Build better habits and routines. Simple. Powerful. Yours.
        </p>
      </section>
    </main>
  );
}
