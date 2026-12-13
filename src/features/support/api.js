import { apiFetch } from '../../shared/services/api.js';

export function listSupportPrograms({ city, category, signal }) {
  const params = new URLSearchParams();
  if (city) params.set('city', city);
  if (category) params.set('category', category);
  return apiFetch('/support?' + params, { signal, credentials: 'omit' });
}

export function getSupportProgram(id, signal) {
  return apiFetch('/support/' + encodeURIComponent(id), { signal, credentials: 'omit' });
}

export function listMySupportRequests(signal) {
  return apiFetch('/support-requests', { signal, cache: 'no-store' });
}

export function createSupportRequest(request) {
  return apiFetch('/support-requests', { method: 'POST', body: request });
}

export function listVolunteerQueue(signal) {
  return apiFetch('/support-requests/queue', { signal, cache: 'no-store' });
}

export function acceptSupportRequest(id) {
  return apiFetch('/support-requests/queue/' + encodeURIComponent(id) + '/accept', { method: 'POST' });
}
