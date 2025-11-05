export default function HomePage() {
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '2rem' }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '3rem', margin: '0 0 1rem' }}>Hello ??</h1>
        <p style={{ opacity: 0.85, marginBottom: '2rem' }}>Your Next.js app is live on Vercel.</p>
        <a href="https://nextjs.org" style={{ display: 'inline-block', padding: '0.75rem 1rem', borderRadius: 8, background: '#4f46e5', color: '#fff', textDecoration: 'none' }}>
          Learn Next.js
        </a>
      </div>
    </main>
  );
}
