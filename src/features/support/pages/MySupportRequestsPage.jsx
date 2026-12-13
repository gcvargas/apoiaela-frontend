import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { createSupportRequest, listMySupportRequests } from '../api.js';
import { volunteerSupportAreas } from '../categories.js';
import useSupportPrograms from '../hooks/useSupportPrograms.js';
import { button, card, input, label, page } from '../../../shared/styles/catalog.js';

export default function MySupportRequestsPage() {
  const [params] = useSearchParams();
  const area = volunteerSupportAreas.find(({ value }) => value === params.get('area'));
  const query = area ? '?area=' + area.value : '';
  const { data: requests, loading, error, retry } = useSupportPrograms(listMySupportRequests);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const needsAccount = error?.status === 401 || error?.status === 403;
  const hasWaitingRequest = requests?.some((request) => request.area === area?.value && request.status === 'WAITING');

  async function submit(event) {
    event.preventDefault();
    if (isSubmitting || hasWaitingRequest) return;
    const form = event.currentTarget;
    const city = new FormData(form).get('city').trim();
    setIsSubmitting(true);
    setSubmitError('');
    setConfirmation('');
    try {
      await createSupportRequest({ area: area.value, city: city || null });
      form.reset();
      setConfirmation('Seu pedido foi enviado.');
      retry();
    } catch (failure) {
      setSubmitError(failure.status === 401 || failure.status === 403
        ? 'Entre novamente com sua conta de solicitante para enviar o pedido.'
        : 'Não foi possível confirmar o envio. Atualize a lista de pedidos antes de tentar novamente.');
      retry();
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className={`${page} mx-auto w-full max-w-3xl`}>
      <Link to="/apoio">Voltar para apoio gratuito</Link>
      <h1 className="my-0">{area?.action ?? 'Minhas solicitações'}</h1>
      {loading && <p role="status">Carregando seus pedidos…</p>}
      {needsAccount && (
        <div className={card}>
          <p>{area ? 'Entre ou crie uma conta gratuita para enviar seu pedido de apoio.' : 'Entre com sua conta de solicitante para acompanhar seus pedidos.'}</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to={'/entrar' + query}>Entrar na minha conta</Link>
            {area && <Link to={'/cadastro' + query}>Criar conta gratuita</Link>}
          </div>
        </div>
      )}
      {error && !needsAccount && (
        <div role="alert" className={card}>
          <p>Não foi possível carregar seus pedidos.</p>
          <button className={button} onClick={retry}>Tentar novamente</button>
        </div>
      )}
      {area && requests && !hasWaitingRequest && (
        <form className={card} onSubmit={submit}>
          <p>Seu pedido será encaminhado à fila de profissionais voluntários da área.</p>
          <label className={label}>Cidade (opcional)<input className={input} name="city" maxLength={100} /></label>
          <button className={`${button} justify-self-start disabled:opacity-70`} disabled={isSubmitting}>
            {isSubmitting ? 'Enviando…' : 'Enviar pedido'}
          </button>
        </form>
      )}
      {confirmation && <p role="status">{confirmation}</p>}
      {submitError && <p role="alert">{submitError}</p>}
      {requests && (
        <section aria-label="Meus pedidos" className="grid gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="m-0">Meus pedidos</h2>
            <button className="min-h-11 cursor-pointer rounded-md border border-line px-3" onClick={retry}>Atualizar pedidos</button>
          </div>
          {requests.length === 0 && <p>Você ainda não tem pedidos de apoio.</p>}
          {requests.map((request) => (
            <article className={card} key={request.id}>
              <h3>{volunteerSupportAreas.find(({ value }) => value === request.area)?.label ?? 'Pedido de apoio'}</h3>
              <p className="font-semibold text-primary-dark">
                {request.status === 'ACCEPTED' ? 'Pedido aceito' : 'Aguardando atendimento'}
              </p>
              {request.status === 'ACCEPTED' && request.volunteerName && <p>Profissional que aceitou: {request.volunteerName}</p>}
            </article>
          ))}
        </section>
      )}
    </section>
  );
}
