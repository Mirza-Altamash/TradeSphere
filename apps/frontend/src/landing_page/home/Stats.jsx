import React from "react";

function Stats() {
  return (
    <div className="section-padding" style={{ backgroundColor: 'var(--bg-surface)' }}>
      <div className="container-custom">
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
          <h2 style={{ fontWeight: 600, letterSpacing: '-0.5px', marginBottom: '1rem' }}>Built for the next generation of traders</h2>
          <p style={{ fontSize: '1.125rem', maxWidth: '700px', margin: '0 auto' }}>
            We've engineered TradeSphere from the ground up to provide a seamless, secure, and lightning-fast trading simulation experience.
          </p>
        </div>

        <div className="row g-5">
          <div className="col-12 col-md-4">
            <div style={{ padding: 'var(--space-6)', backgroundColor: 'var(--bg-app)', borderRadius: 'var(--radius-lg)', height: '100%', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>⚡</div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', fontWeight: 600 }}>High-Performance UI</h3>
              <p style={{ fontSize: '1rem' }}>
                Our Vite-powered React dashboard ensures your orders, watchlists, and portfolio data render with zero lag. No bloat, just speed.
              </p>
            </div>
          </div>
          
          <div className="col-12 col-md-4">
            <div style={{ padding: 'var(--space-6)', backgroundColor: 'var(--bg-app)', borderRadius: 'var(--radius-lg)', height: '100%', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--color-success)' }}>🛡️</div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', fontWeight: 600 }}>Secure Authentication</h3>
              <p style={{ fontSize: '1rem' }}>
                Your data is protected by industry-standard JWT sessions, secure HttpOnly cookies, and strict CORS policies.
              </p>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div style={{ padding: 'var(--space-6)', backgroundColor: 'var(--bg-app)', borderRadius: 'var(--radius-lg)', height: '100%', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>💸</div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', fontWeight: 600 }}>Transparent execution</h3>
              <p style={{ fontSize: '1rem' }}>
                Understand exact pricing mechanics with our simulated flat-fee structure. What you see is exactly what you get.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;
