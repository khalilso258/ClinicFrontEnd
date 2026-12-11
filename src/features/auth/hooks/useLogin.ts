import { useState } from 'react';
import { login } from '../api/login';
import type { LoginRequest, LoginResponse } from '../types/loginResponse';

export function useLogin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const signIn = async (payload: LoginRequest): Promise<LoginResponse | null> => {
    setError(null);
    setLoading(true);

    try {
      return await login(payload);
    } catch (err) {
      setError(err instanceof Error
        ? err.message || 'Invalid email or password. Please try again.'
        : 'Invalid email or password. Please try again.');
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { signIn, loading, error, clearError: () => setError(null) };
}
