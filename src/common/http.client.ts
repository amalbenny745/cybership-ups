import { AppError } from './errors';

export class HttpClient {
  async request<T>(url: string, options: RequestInit, timeout = 5000): Promise<T> {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeout);

    try {
      const res = await fetch(url, { ...options, signal: controller.signal });

      if (!res.ok) {
        throw new AppError('HTTP_ERROR', `HTTP ${res.status}`, res.status);
      }

      return (await res.json()) as T;
    } catch (err: any) {
      if (err.name === 'AbortError') {
        throw new AppError('TIMEOUT', 'Request timed out');
      }
      throw err;
    } finally {
      clearTimeout(id);
    }
  }
}