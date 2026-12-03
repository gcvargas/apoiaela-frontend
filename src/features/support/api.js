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
