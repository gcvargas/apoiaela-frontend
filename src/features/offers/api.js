// Chamadas à API do domínio "ofertas" (pacote ofertas/ do backend).
import { apiFetch } from '../../shared/services/api.js';

export function getService(id, signal) {
  return apiFetch('/offers/services/' + encodeURIComponent(id), { signal });
}

export function getJob(id, signal) {
  return apiFetch('/offers/jobs/' + encodeURIComponent(id), { signal });
}
