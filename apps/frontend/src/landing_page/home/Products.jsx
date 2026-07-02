import React from "react";
import { Link } from "react-router-dom";

function Products() {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
          <h2 style={{ fontWeight: 600, letterSpacing: '-0.5px', marginBottom: '1rem' }}>The TradeSphere Ecosystem</h2>
          <p style={{ fontSize: '1.125rem', maxWidth: '700px', margin: '0 auto' }}>
            A comprehensive suite of trading tools designed to help you analyze, execute, and manage your portfolio with precision.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-12 col-md-6">
            <div style={{ padding: 'var(--space-6)', backgroundColor: 'var(--bg-app)', borderRadius: 'var(--radius-lg)', height: '100%', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: 600 }}>Trading Dashboard</h3>
              <p style={{ fontSize: '1.125rem', marginBottom: '1.5rem' }}>
                Our flagship platform offering real-time market data, advanced charting, and lightning-fast order execution.
              </p>
              <Link to="/products" style={{ fontWeight: 500 }}>
                Learn more →
              </Link>
            </div>
          </div>
          
          <div className="col-12 col-md-6">
            <div style={{ padding: 'var(--space-6)', backgroundColor: 'var(--bg-app)', borderRadius: 'var(--radius-lg)', height: '100%', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: 600 }}>Custom Watchlists</h3>
              <p style={{ fontSize: '1.125rem', marginBottom: '1.5rem' }}>
                Track up to 50 instruments simultaneously. Filter, sort, and pin your favorite stocks to stay ahead of the market.
              </p>
              <Link to="/products" style={{ fontWeight: 500 }}>
                Learn more →
              </Link>
            </div>
          </div>

          <div className="col-12 col-md-6">
            <div style={{ padding: 'var(--space-6)', backgroundColor: 'var(--bg-app)', borderRadius: 'var(--radius-lg)', height: '100%', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: 600 }}>Real-time Analytics</h3>
              <p style={{ fontSize: '1.125rem', marginBottom: '1.5rem' }}>
                Track your P&L, margins, and account value instantly. Visualize your portfolio with our interactive charts.
              </p>
              <Link to="/products" style={{ fontWeight: 500 }}>
                Learn more →
              </Link>
            </div>
          </div>

          <div className="col-12 col-md-6">
            <div style={{ padding: 'var(--space-6)', backgroundColor: 'var(--bg-app)', borderRadius: 'var(--radius-lg)', height: '100%', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: 600 }}>Instant Orders</h3>
              <p style={{ fontSize: '1.125rem', marginBottom: '1.5rem' }}>
                Place market, limit, and stop-loss orders directly from the chart. No page reloads, just pure speed.
              </p>
              <Link to="/products" style={{ fontWeight: 500 }}>
                Learn more →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Products;
