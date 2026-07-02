import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import LoginForm from '../features/auth/LoginForm';

// Mock the store to avoid network/router state issues during simple render test
vi.mock('../features/auth/store', () => {
  return {
    useAuthStore: () => ({
      setCredentials: vi.fn(),
    })
  };
});

describe('LoginForm Component', () => {
  it('renders login form correctly', () => {
    render(
      <BrowserRouter>
        <LoginForm />
      </BrowserRouter>
    );
    
    expect(screen.getByRole('heading', { name: /Login to TradeSphere/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/^Email$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Login/i })).toBeInTheDocument();
  });
});
