import { apiFetch } from '../../shared/services/api.js';

export { apiFetch };

export function signIn(credentials) {
  return apiFetch('/auth/login', { method: 'POST', body: credentials });
}

export function getCurrentAccount() {
  return apiFetch('/accounts/me');
}
