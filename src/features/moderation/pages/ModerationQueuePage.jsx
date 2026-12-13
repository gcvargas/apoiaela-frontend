import { useState } from 'react';
import { Link } from 'react-router-dom';
import { volunteerSupportAreas } from '../../support/categories.js';
import useSupportPrograms from '../../support/hooks/useSupportPrograms.js';
import { button, card, page } from '../../../shared/styles/catalog.js';
import { approveVolunteer, listPendingVolunteers } from '../api.js';

export default function ModerationQueuePage() {
  const { data: volunteers, loading, error, retry } = useSupportPrograms(listPendingVolunteers);
  const [approving, setApproving] = useState(null);
  const [message, setMessage] = useState('');
  const [approvalError, setApprovalError] = useState('');
  const needsAdmin = error?.status === 401 || error?.status === 403;

  async function approve(volunteer) {
    if (approving !== null) return;
    setApproving(volunteer.accountId);
    setMessage('');
    setApprovalError('');
    try {
      await approveVolunteer(volunteer.accountId);
      setMessage(`Cadastro de ${volunteer.name} aprovado.`);
    } catch (failure) {
      setApprovalError(failure.status === 409
        ? 'Este cadastro já foi analisado.'
        : 'Não foi possível aprovar este cadastro.');
    } finally {
      retry();
      setApproving(null);
    }
  }

  return (
    <section className={`${page} mx-auto w-full max-w-3xl`}>
      <h1 className="my-0">Moderação de voluntários</h1>
      {loading && <p role="status">Carregando cadastros…</p>}
      {needsAdmin && <Link to="/entrar">Entrar com uma conta de administração</Link>}
      {error && !needsAdmin && (
        <div className={card} role="alert">
          <p>Não foi possível carregar os cadastros.</p>
          <button className={button} onClick={retry}>Tentar novamente</button>
        </div>
      )}
      {message && <p role="status">{message}</p>}
      {approvalError && <p role="alert">{approvalError}</p>}
      {volunteers?.length === 0 && <p>Nenhum cadastro de voluntariado aguarda aprovação.</p>}
      {volunteers?.map((volunteer) => (
        <article className={card} key={volunteer.accountId}>
          <h2>{volunteer.name}</h2>
          <p>{volunteerSupportAreas.find(({ value }) => value === volunteer.area)?.label}</p>
          <p>Registro profissional: {volunteer.registration}</p>
          <button className={`${button} justify-self-start disabled:opacity-70`} disabled={approving !== null} onClick={() => approve(volunteer)}>
            {approving === volunteer.accountId ? 'Aprovando…' : 'Aprovar cadastro'}
          </button>
        </article>
      ))}
    </section>
  );
}
