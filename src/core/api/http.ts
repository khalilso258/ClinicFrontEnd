import axios, { type AxiosError } from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:5287';

export class ApiError extends Error {
  status: number;
  details: unknown;

  constructor(status: number, message: string, details: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

export const httpClient = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

httpClient.interceptors.request.use((config) => {
  const accessToken = sessionStorage.getItem('accessToken');
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
  return config;
});

httpClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (!axios.isAxiosError(error)) return Promise.reject(error);

    const axiosError = error as AxiosError<unknown>;
    const status = axiosError.response?.status ?? 0;
    const details = axiosError.response?.data;
    let message = status ? `Request failed (${status})` : 'Network request failed';

    if (details && typeof details === 'object') {
      const data = details as Record<string, unknown>;
      if (typeof data.message === 'string') message = data.message;
      else if (typeof data.title === 'string') message = data.title;
      else if (data.errors && typeof data.errors === 'object') {
        const messages = Object.values(data.errors as Record<string, unknown>)
          .flatMap((value) => Array.isArray(value) ? value : [value])
          .filter((value): value is string => typeof value === 'string');
        if (messages.length) message = messages.join(' ');
      }
    } else if (typeof details === 'string' && details) {
      message = details;
    } else if (axiosError.message && !axiosError.response) {
      message = axiosError.message;
    }

    return Promise.reject(new ApiError(status, message, details));
  },
);

export async function postJson<T>(path: string, body: unknown): Promise<T> {
  const response = await httpClient.post<T>(path, body);
  return (response.data ?? {}) as T;
}
