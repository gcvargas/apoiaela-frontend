import { apiFetch } from '../../shared/services/api.js';

export { apiFetch };

export function signIn(credentials) {
  return apiFetch('/auth/login', { method: 'POST', body: credentials });
}

export function getCurrentAccount(signal) {
  return apiFetch('/accounts/me', { signal });
}

export function registerVolunteer(registration) {
  return apiFetch('/volunteers', { method: 'POST', body: registration });
}

export function registerCompany(registration) {
  return apiFetch('/accounts', { method: 'POST', body: { ...registration, accountType: 'COMPANY' } });
}
