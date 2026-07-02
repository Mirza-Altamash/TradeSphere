import React from 'react';
import { Link } from 'react-router-dom';
import SignupForm from '../features/auth/SignupForm';

const Signup = () => {
  return (
    <div style={{ backgroundColor: 'var(--bg-app)', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ marginTop: '2rem', marginBottom: '1rem' }}>
        {/* Placeholder for Logo */}
        <h1 style={{ color: '#387ed1', margin: 0 }}>TradeSphere</h1>
      </div>
      <SignupForm />
      <div className="auth-links" style={{ marginBottom: '2rem' }}>
        Already have an account? <Link to="/login">Log in here</Link>
      </div>
    </div>
  );
};

export default Signup;
