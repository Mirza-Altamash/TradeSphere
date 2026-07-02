import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg sticky-top" style={{ backgroundColor: 'var(--bg-app)', borderBottom: '1px solid var(--border-color)', padding: '1rem 0' }}>
      <div className="container-custom" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
        
        {/* Brand Logo */}
        <Link className="navbar-brand" to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: 'var(--color-primary)', fontSize: '1.5rem', letterSpacing: '-0.5px' }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor"/>
            <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          TradeSphere
        </Link>
        
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
          style={{ border: 'none', background: 'transparent' }}
        >
          <span className="navbar-toggler-icon" style={{ fontSize: '1.5rem' }}>☰</span>
        </button>

        {/* Navigation Links */}
        <div className="collapse navbar-collapse justify-content-end" id="navbarSupportedContent" style={{ flexGrow: 0 }}>
          <ul className="navbar-nav align-items-center" style={{ gap: 'var(--space-6)', margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'row' }}>
            <li className="nav-item">
              <Link className="nav-link" to="/products" style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
                Products
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/pricing" style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
                Pricing
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/education" style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
                Education
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/support" style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
                Support
              </Link>
            </li>
            
            {/* Auth Buttons */}
            <li className="nav-item ms-lg-4" style={{ display: 'flex', gap: 'var(--space-4)' }}>
              <a href="http://localhost:3001/login" className="btn-custom btn-outline-custom" style={{ padding: '0.5rem 1.25rem', fontSize: '0.95rem' }}>
                Login
              </a>
              <a href="http://localhost:3001/signup" className="btn-custom btn-primary-custom" style={{ padding: '0.5rem 1.25rem', fontSize: '0.95rem' }}>
                Sign Up
              </a>
            </li>
          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
