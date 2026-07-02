import React from "react";
import { useAuthStore } from "../features/auth/store";

const Summary = () => {
  const user = useAuthStore((state) => state.user);
  
  return (
    <>
      <div style={{ marginBottom: 'var(--space-6)' }}>
        <h2 style={{ fontWeight: 500, color: 'var(--text-primary)', marginBottom: 'var(--space-2)' }}>Hi, {user?.username || "User"}!</h2>
        <hr />
      </div>

      <div className="metric-row">
        {/* Equity Section */}
        <div className="card" style={{ flex: 1 }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>Equity</h3>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)' }}>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: 300, color: 'var(--text-primary)' }}>3.74k</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-tertiary)' }}>Margin available</div>
            </div>
            <div style={{ height: '60px', borderLeft: '1px solid var(--border-color)', margin: '0 var(--space-4)' }}></div>
            <div style={{ flex: 1 }}>
              <div className="data-row">
                <span className="label">Margins used</span>
                <span className="value">0</span>
              </div>
              <div className="data-row">
                <span className="label">Opening balance</span>
                <span className="value">3.74k</span>
              </div>
            </div>
          </div>
        </div>

        {/* Holdings Section */}
        <div className="card" style={{ flex: 1 }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>Holdings (13)</h3>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)' }}>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: 300, color: 'var(--color-success)' }}>
                1.55k <span style={{ fontSize: '1rem', fontWeight: 400 }}>+5.20%</span>
              </div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-tertiary)' }}>P&L</div>
            </div>
            <div style={{ height: '60px', borderLeft: '1px solid var(--border-color)', margin: '0 var(--space-4)' }}></div>
            <div style={{ flex: 1 }}>
              <div className="data-row">
                <span className="label">Current Value</span>
                <span className="value">31.43k</span>
              </div>
              <div className="data-row">
                <span className="label">Investment</span>
                <span className="value">29.88k</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Summary;