import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return ( 
        <div className='container-custom section-padding' style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
            <h1 style={{ fontSize: '4rem', fontWeight: 700, letterSpacing: '-1px', marginBottom: '1.5rem', color: 'var(--text-primary)', maxWidth: '800px' }}>
                Modern stock & derivatives trading, <span style={{ color: 'var(--color-primary)' }}>simplified.</span>
            </h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', marginBottom: '3rem', lineHeight: '1.6' }}>
                Experience the fastest, most reliable platform to invest in your future. Build your portfolio with zero friction and advanced analytics.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <a href="http://localhost:3001/signup" className='btn-custom btn-primary-custom' style={{ minWidth: '200px' }}>
                    Open a TradeSphere account
                </a>
                <Link to="/products" className='btn-custom btn-outline-custom' style={{ minWidth: '200px' }}>
                    Explore platform
                </Link>
            </div>
        </div>
     );
}

export default Hero;
