import api from '../../lib/api';
import { useAuthStore } from './store';

export const loginUser = async (email, password) => {
  const response = await api.post('/auth/login', { email, password });
  const { user, accessToken } = response.data.data;
  useAuthStore.getState().setCredentials(user, accessToken);
  return user;
};

export const signupUser = async (username, email, password) => {
  const response = await api.post('/auth/signup', { username, email, password });
  const { user, accessToken } = response.data.data;
  useAuthStore.getState().setCredentials(user, accessToken);
  return user;
};

export const logoutUser = async () => {
  try {
    await api.post('/auth/logout');
  } catch (error) {
    console.error('Logout failed on backend, clearing local state anyway', error);
  } finally {
    useAuthStore.getState().logout();
  }
};
