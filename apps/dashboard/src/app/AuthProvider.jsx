import React, { useEffect, useState } from 'react';
import { useAuthStore } from '../features/auth/store';
import api from '../lib/api';

const AuthProvider = ({ children }) => {
  const { setCredentials, setLoading, logout } = useAuthStore();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        // Attempt to silently refresh token using the HttpOnly cookie
        const { data } = await api.post('/auth/refresh');
        const accessToken = data.data.accessToken;

        // With the new token, fetch user profile
        api.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
        const profileRes = await api.get('/auth/me');
        
        setCredentials(profileRes.data.data.user, accessToken);
      } catch (error) {
        // Expected if not logged in (no cookie or expired)
        logout();
      } finally {
        setLoading(false);
        setIsReady(true);
      }
    };

    initializeAuth();
  }, [setCredentials, setLoading, logout]);

  // Professional, minimal loader
  if (!isReady) {
    return (
      <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f9f9f9', fontFamily: 'sans-serif' }}>
        <h2 style={{ color: '#387ed1', margin: '0 0 1rem 0' }}>TradeSphere</h2>
        <div style={{ width: '40px', height: '40px', border: '3px solid #e0e0e0', borderTop: '3px solid #387ed1', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
        <style>
          {`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}
        </style>
      </div>
    );
  }

  return <>{children}</>;
};

export default AuthProvider;
