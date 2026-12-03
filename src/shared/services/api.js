// Cliente HTTP para a API do backend (Spring Boot).
// A URL base vem de VITE_API_URL (ver .env.example).
export const API_URL = (import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? '/api' : 'http://localhost:8080/api')).replace(/\/$/, '');

export async function apiFetch(path, { body, headers, ...options } = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    credentials: 'include',
    headers: {
      ...(body !== undefined && { 'Content-Type': 'application/json' }),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const error = new Error(`Erro ${response.status} ao acessar ${path}`);
    error.status = response.status;
    throw error;
  }

  return response.status === 204 ? null : response.json();
}
