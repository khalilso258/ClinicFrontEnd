// src/features/auth/api/login.ts
import { postJson } from '../../../core/api/http';
import type { LoginRequest, LoginResponse } from '../types/loginResponse';

export function login(payload: LoginRequest): Promise<LoginResponse> {
  return postJson<LoginResponse>('/api/auth/login', payload).then((response) => {
    if (response.accessToken) {
      sessionStorage.setItem('accessToken', response.accessToken);
    }
    return response;
  });
}
