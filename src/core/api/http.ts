// src/core/api/http.ts
const API_BASE = import.meta.env.VITE_API_BASE ?? '';

export class ApiError extends Error {
  status: number;
  details: unknown;
  constructor(status: number, message: string, details: unknown) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

export async function postJson<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const text = await res.text();
  let data: unknown = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    if (data && typeof data === 'object') {
      const d = data as Record<string, unknown>;
      if (typeof d.message === 'string') message = d.message;
      else if (typeof d.title === 'string') message = d.title;
      else if (d.errors && typeof d.errors === 'object') {
        const errs = Object.values(d.errors as Record<string, unknown>).flat();
        if (errs.length) message = errs.join(' ');
      }
    } else if (typeof data === 'string' && data) {
      message = data;
    }
    throw new ApiError(res.status, message, data);
  }
  return (data ?? {}) as T;
}
