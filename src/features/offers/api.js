// Chamadas à API do domínio "ofertas" (pacote ofertas/ do backend).
import { apiFetch } from '../../shared/services/api.js';

// US14: o catálogo público mostra só vagas (serviços estão fora do MVP).
export function listJobs({ city, category, signal }) {
  const params = new URLSearchParams({ type: 'JOB' });
  if (city) params.set('city', city);
  if (category) params.set('category', category);
  return apiFetch('/offers?' + params, { signal, credentials: 'omit' });
}

export function getService(id, signal) {
  return apiFetch('/offers/services/' + encodeURIComponent(id), { signal });
}

export function getJob(id, signal) {
  return apiFetch('/offers/jobs/' + encodeURIComponent(id), { signal });
}

export function submitJob(job) {
  return apiFetch('/offers', { method: 'POST', body: { ...job, offerType: 'JOB', category: 'EMPLOYMENT' } });
}
