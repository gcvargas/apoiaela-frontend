import { apiFetch } from '../../shared/services/api.js';

export { apiFetch };

export function signIn(credentials) {
  return apiFetch('/auth/login', { method: 'POST', body: credentials });
}

export function signOut() {
  return apiFetch('/auth/logout', { method: 'POST' });
}

export function getCurrentAccount(signal) {
  return apiFetch('/accounts/me', { signal, cache: 'no-store' });
}

export function registerVolunteer(registration) {
  return apiFetch('/volunteers', { method: 'POST', body: registration });
}

export function registerCompany(registration) {
  return apiFetch('/accounts', { method: 'POST', body: { ...registration, accountType: 'COMPANY' } });
}

export function registerApplicant(registration) {
  return apiFetch('/accounts', { method: 'POST', body: { ...registration, accountType: 'APPLICANT' } });
}

export function getVolunteerProfile(signal) {
  return apiFetch('/volunteers/me', { signal, cache: 'no-store' });
}
