import { describe, it, expect, beforeEach } from 'vitest';
import { useAuthStore } from '../features/auth/store';

describe('useAuthStore', () => {
  beforeEach(() => {
    useAuthStore.setState({ user: null, accessToken: null, isAuthenticated: false, isLoading: true });
  });

  it('should initialize with default state', () => {
    const state = useAuthStore.getState();
    expect(state.user).toBeNull();
    expect(state.accessToken).toBeNull();
    expect(state.isAuthenticated).toBe(false);
    expect(state.isLoading).toBe(true);
  });

  it('should set credentials correctly', () => {
    const testUser = { id: 1, email: 'test@example.com' };
    useAuthStore.getState().setCredentials(testUser, 'test-token');
    
    const state = useAuthStore.getState();
    expect(state.user).toEqual(testUser);
    expect(state.accessToken).toBe('test-token');
    expect(state.isAuthenticated).toBe(true);
    expect(state.isLoading).toBe(false);
  });

  it('should logout correctly', () => {
    useAuthStore.setState({ user: { id: 1 }, accessToken: 'token', isAuthenticated: true, isLoading: false });
    
    useAuthStore.getState().logout();
    
    const state = useAuthStore.getState();
    expect(state.user).toBeNull();
    expect(state.accessToken).toBeNull();
    expect(state.isAuthenticated).toBe(false);
    expect(state.isLoading).toBe(false);
  });
});
