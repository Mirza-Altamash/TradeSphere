import React from 'react';
import { Link } from 'react-router-dom';
import LoginForm from '../features/auth/LoginForm';

const Login = () => {
  return (
    <div style={{ backgroundColor: 'var(--bg-app)', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ marginTop: '2rem', marginBottom: '1rem' }}>
        {/* Placeholder for Logo */}
        <h1 style={{ color: '#387ed1', margin: 0 }}>TradeSphere</h1>
      </div>
      <LoginForm />
      <div className="auth-links">
        Don't have an account? <Link to="/signup">Sign up here</Link>
      </div>
    </div>
  );
};

export default Login;
