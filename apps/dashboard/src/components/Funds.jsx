import React from "react";
import { Link } from "react-router-dom";

const Funds = () => {
  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-6)' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Instant, zero-cost fund transfers with UPI</p>
        <div>
          <Link className="btn btn-success" style={{ backgroundColor: 'var(--color-success)', color: 'white', marginRight: 'var(--space-2)' }}>Add funds</Link>
          <Link className="btn btn-blue">Withdraw</Link>
        </div>
      </div>

      <div className="metric-row">
        <div className="card" style={{ flex: 2 }}>
          <h3 style={{ marginBottom: 'var(--space-4)', fontSize: '1.25rem', fontWeight: 500 }}>Equity</h3>

          <div className="data-row">
            <span className="label">Available margin</span>
            <span className="value highlight">4,043.10</span>
          </div>
          <div className="data-row">
            <span className="label">Used margin</span>
            <span className="value">3,757.30</span>
          </div>
          <div className="data-row">
            <span className="label">Available cash</span>
            <span className="value">4,043.10</span>
          </div>
          <hr />
          <div className="data-row">
            <span className="label">Opening Balance</span>
            <span className="value">4,043.10</span>
          </div>
          <div className="data-row">
            <span className="label">Payin</span>
            <span className="value">4064.00</span>
          </div>
          <div className="data-row">
            <span className="label">SPAN</span>
            <span className="value">0.00</span>
          </div>
          <div className="data-row">
            <span className="label">Delivery margin</span>
            <span className="value">0.00</span>
          </div>
          <div className="data-row">
            <span className="label">Exposure</span>
            <span className="value">0.00</span>
          </div>
          <div className="data-row">
            <span className="label">Options premium</span>
            <span className="value">0.00</span>
          </div>
          <hr />
          <div className="data-row">
            <span className="label">Collateral (Liquid funds)</span>
            <span className="value">0.00</span>
          </div>
          <div className="data-row">
            <span className="label">Collateral (Equity)</span>
            <span className="value">0.00</span>
          </div>
          <div className="data-row">
            <span className="label">Total Collateral</span>
            <span className="value">0.00</span>
          </div>
        </div>

        <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>You don't have a commodity account</p>
          <Link className="btn btn-blue">Open Account</Link>
        </div>
      </div>
    </>
  );
};

export default Funds;