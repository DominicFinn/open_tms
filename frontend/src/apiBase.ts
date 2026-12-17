const DEFAULT_API_BASE = 'http://localhost:3001';

/**
 * Every request builds its path as `${API_URL}/api/v1/...`, so the configured
 * base must be an origin. Collapse trailing slashes and a `/api` or `/api/v1`
 * suffix so a same-origin proxy cannot produce `/api/api/v1/...`.
 */
export function normaliseApiBase(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return '';

  let base = trimmed.replace(/\/+$/, '');
  if (!base || base === '.' || base === '..') return '';

  if (/\/api(?:\/v1)?$/i.test(base)) {
    base = base.replace(/\/api(?:\/v1)?$/i, '').replace(/\/+$/, '');
  }

  return base;
}

export function resolveApiBase(value?: string): string {
  if (typeof value !== 'string' || !value.trim()) return DEFAULT_API_BASE;
  return normaliseApiBase(value);
}
