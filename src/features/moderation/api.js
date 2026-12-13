// Chamadas à API do domínio "moderacao" (pacote moderacao/ do backend).
import { apiFetch } from '../../shared/services/api.js';

export { apiFetch };

export function listPendingVolunteers(signal) {
  return apiFetch('/admin/volunteers/pending', { signal, cache: 'no-store' });
}

export function approveVolunteer(id) {
  return apiFetch('/admin/volunteers/' + encodeURIComponent(id) + '/decision', {
    method: 'POST',
    body: { decision: 'APPROVED' },
  });
}
