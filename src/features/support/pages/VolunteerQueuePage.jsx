import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getVolunteerProfile } from '../../accounts/api.js';
import { acceptSupportRequest, listVolunteerQueue } from '../api.js';
import { volunteerSupportAreas } from '../categories.js';
import useSupportPrograms from '../hooks/useSupportPrograms.js';
import { button, card, page } from '../../../shared/styles/catalog.js';

async function loadQueue(signal) {
  const profile = await getVolunteerProfile(signal);
  const requests = profile.status === 'APPROVED' ? await listVolunteerQueue(signal) : [];
  return { profile, requests };
}

export default function VolunteerQueuePage() {
  const { data, loading, error, retry } = useSupportPrograms(loadQueue);
  const [accepting, setAccepting] = useState(null);
  const [message, setMessage] = useState('');
  const [acceptError, setAcceptError] = useState('');
  const needsAccount = error?.status === 401 || error?.status === 403;
  const area = volunteerSupportAreas.find(({ value }) => value === data?.profile.area);

  async function accept(id) {
    if (accepting !== null) return;
    setAccepting(id);
    setMessage('');
    setAcceptError('');
    try {
      await acceptSupportRequest(id);
      setMessage('Pedido aceito. A solicitante já pode ver a confirmação.');
      retry();
    } catch (failure) {
      setAcceptError(failure.status === 409
        ? 'Outro profissional já aceitou este pedido.'
        : 'Não foi possível aceitar o pedido. Confira a fila e tente novamente.');
      retry();
    } finally {
      setAccepting(null);
    }
  }

  return (
    <section className={`${page} mx-auto w-full max-w-3xl`}>
      <h1 className="my-0">Fila de atendimento</h1>
      {area && <p className="m-0">{area.label}</p>}
      {loading && <p role="status">Carregando a fila…</p>}
      {needsAccount && <Link to="/entrar?perfil=voluntario">Entrar como voluntário</Link>}
      {error && !needsAccount && (
        <div className={card} role="alert">
          <p>Não foi possível carregar a fila.</p>
          <button className={button} onClick={retry}>Tentar novamente</button>
        </div>
      )}
      {data?.profile.status === 'PENDING' && <p role="status">Seu cadastro aguarda aprovação. A fila ficará disponível após a aprovação.</p>}
      {data?.profile.status === 'REJECTED' && <p role="status">Seu cadastro de voluntariado não foi aprovado.</p>}
      {message && <p role="status">{message}</p>}
      {acceptError && <p role="alert">{acceptError}</p>}
      {data?.profile.status === 'APPROVED' && (
        <>
          <button className="min-h-11 cursor-pointer justify-self-start rounded-md border border-line px-3" onClick={retry} disabled={accepting !== null}>Atualizar fila</button>
          {data.requests.length === 0 && <p>Nenhum pedido aguardando atendimento na sua área.</p>}
          {data.requests.map((request) => (
            <article className={card} key={request.id}>
              <h2>Pedido nº {request.id}</h2>
              {request.city && <p>Cidade: {request.city}</p>}
              <button className={`${button} justify-self-start disabled:opacity-70`} disabled={accepting !== null} onClick={() => accept(request.id)}>
                {accepting === request.id ? 'Aceitando…' : 'Aceitar pedido'}
              </button>
            </article>
          ))}
        </>
      )}
    </section>
  );
}
