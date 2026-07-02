import React from "react";
import { Link } from "react-router-dom";

function Education() {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <div className="row align-items-center">
          <div className="col-12 col-md-6 mb-5 mb-md-0 text-center">
             <div style={{ width: '100%', height: '300px', backgroundColor: 'var(--bg-surface)', borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)' }}>
               <span style={{ fontSize: '4rem' }}>📚</span>
             </div>
          </div>
          <div className="col-12 col-md-6" style={{ paddingLeft: 'var(--space-8)' }}>
            <h2 className="mb-4" style={{ fontWeight: 600, letterSpacing: '-0.5px' }}>Free and open market education</h2>
            
            <p style={{ fontSize: '1.125rem', marginBottom: 'var(--space-4)', color: 'var(--text-secondary)' }}>
              Welcome to <strong>TradeSphere Learn</strong>, our comprehensive simulated education hub. We cover everything from the basics of stock markets to advanced derivatives trading strategies.
            </p>
            <Link to="/education" style={{ fontWeight: 500, display: 'inline-flex', alignItems: 'center', marginBottom: 'var(--space-8)' }}>
              Explore TradeSphere Learn <span style={{ marginLeft: '8px' }}>→</span>
            </Link>

            <p style={{ fontSize: '1.125rem', marginBottom: 'var(--space-4)', color: 'var(--text-secondary)' }}>
             Join the <strong>TradeSphere Community</strong>, our active forum for discussing trading theories, asking questions, and interacting with other simulation users.
            </p>
            <Link to="/support" style={{ fontWeight: 500, display: 'inline-flex', alignItems: 'center' }}>
             Visit Community Forum <span style={{ marginLeft: '8px' }}>→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Education;
