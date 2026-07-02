import React from "react";
import { Link } from "react-router-dom";

function Pricing() {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <div className="row align-items-center">
          <div className="col-12 col-md-5 mb-5 mb-md-0">
            <h2 className="mb-4" style={{ fontWeight: 600, letterSpacing: '-0.5px' }}>Simple, flat pricing</h2>
            <p style={{ fontSize: '1.125rem', marginBottom: 'var(--space-4)', color: 'var(--text-secondary)' }}>
              No hidden charges. No complex tier structures. Experience a simulated trading environment that mimics real-world flat-fee brokerage structures.
            </p>
            <Link to="/pricing" style={{ fontWeight: 500, display: 'inline-flex', alignItems: 'center' }}>
              View pricing details <span style={{ marginLeft: '8px' }}>→</span>
            </Link>
          </div>
          
          <div className="col-12 col-md-1"></div>

          <div className="col-12 col-md-6">
            <div className="row text-center">
              <div className="col-6 p-4" style={{ border: '1px solid var(--border-color)', borderRight: 'none', backgroundColor: 'var(--bg-surface)' }}>
                <h2 className="mb-3" style={{ color: 'var(--color-primary)' }}>₹0</h2>
                <p style={{ fontSize: '0.875rem', margin: 0, color: 'var(--text-secondary)' }}>Free account opening & maintenance</p>
              </div>
              <div className="col-6 p-4" style={{ border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-surface)' }}>
                <h2 className="mb-3" style={{ color: 'var(--color-primary)' }}>₹20</h2>
                <p style={{ fontSize: '0.875rem', margin: 0, color: 'var(--text-secondary)' }}>Flat fee for simulated intraday trades</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
