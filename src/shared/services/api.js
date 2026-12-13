// Cliente HTTP para a API do backend (Spring Boot).
// A URL base vem de VITE_API_URL (ver .env.example).
export const API_URL = (import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? '/api' : 'http://localhost:8080/api')).replace(/\/$/, '');

const readOnlyMethods = new Set(['GET', 'HEAD', 'OPTIONS', 'TRACE']);

export async function apiFetch(path, { body, headers, ...options } = {}) {
  const requestHeaders = new Headers(headers);
  if (body !== undefined && !requestHeaders.has('Content-Type')) {
    requestHeaders.set('Content-Type', 'application/json');
  }

  const method = (options.method ?? 'GET').toUpperCase();
  if (!readOnlyMethods.has(method)) {
    const csrf = await apiFetch('/auth/csrf', { signal: options.signal, cache: 'no-store' });
    if (!csrf?.headerName || !csrf.token) {
      throw new Error('A API não retornou um token CSRF válido.');
    }
    requestHeaders.set(csrf.headerName, csrf.token);
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    credentials: 'include',
    headers: requestHeaders,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const error = new Error(`Erro ${response.status} ao acessar ${path}`);
    error.status = response.status;
    throw error;
  }

  return response.status === 204 ? null : response.json();
}
