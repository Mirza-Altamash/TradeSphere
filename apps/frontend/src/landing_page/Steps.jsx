import React from 'react';

function Steps() {
    return ( 
      <div className="section-padding text-center" style={{ backgroundColor: 'var(--bg-app)' }}>
        <div className="container-custom">
          <h2 className="mb-5" style={{ fontWeight: 600, letterSpacing: '-0.5px' }}>Start trading in 3 simple steps</h2>
          
          <div className="row g-4 mb-5 text-center" style={{ marginTop: 'var(--space-8)' }}>
            <div className="col-12 col-md-4">
              <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '64px', height: '64px', borderRadius: '50%', backgroundColor: 'var(--bg-surface)', border: '2px solid var(--color-primary)', fontSize: '1.5rem', fontWeight: 600, color: 'var(--color-primary)', marginBottom: '1.5rem' }}>
                1
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>Create Account</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Sign up with your email and set a secure password.</p>
            </div>
            
            <div className="col-12 col-md-4">
              <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '64px', height: '64px', borderRadius: '50%', backgroundColor: 'var(--bg-surface)', border: '2px solid var(--color-primary)', fontSize: '1.5rem', fontWeight: 600, color: 'var(--color-primary)', marginBottom: '1.5rem' }}>
                2
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>Login to Dashboard</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Access your personalized trading interface.</p>
            </div>
            
            <div className="col-12 col-md-4">
              <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '64px', height: '64px', borderRadius: '50%', backgroundColor: 'var(--bg-surface)', border: '2px solid var(--color-primary)', fontSize: '1.5rem', fontWeight: 600, color: 'var(--color-primary)', marginBottom: '1.5rem' }}>
                3
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>Start Trading</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Simulate real market conditions with flat pricing.</p>
            </div>
          </div>
          
          <a href="http://localhost:3001/signup" className="btn-custom btn-primary-custom" style={{ padding: '0.75rem 2rem', fontSize: '1.25rem' }}>
            Open a TradeSphere account
          </a>
        </div>
      </div>
     );
}

export default Steps;