// src/features/auth/api/registerAdmin.ts
import { postJson } from '../../../core/api/http';
import type { RegisterAdminRequest } from '../types/registerAdminRequest';

export function registerAdmin(payload: RegisterAdminRequest): Promise<unknown> {
  return postJson('/api/auth/register-admin', payload);
}
