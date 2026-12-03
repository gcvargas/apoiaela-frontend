import { useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getSupportProgram } from '../api.js';
import useSupportPrograms from '../hooks/useSupportPrograms.js';
import { button, card, eyebrow, hero, heroTitle, layout, page } from '../../../shared/styles/catalog.js';

export default function SupportDetailPage() {
  const { id } = useParams();
  const load = useCallback((signal) => getSupportProgram(id, signal), [id]);
  const { data, loading, error, retry } = useSupportPrograms(load);
  const website = /^https?:\/\//i.test(data?.website || '') ? data.website : null;
  return <section className={page}>
    <Link to="/apoio">← Voltar para apoio gratuito</Link>
    {loading && <p role="status">Carregando recurso…</p>}
    {error?.status === 404 && <h1>Recurso indisponível</h1>}
    {error && error.status !== 404 && <div role="alert"><p>Não foi possível abrir o recurso.</p><button className={button} onClick={retry}>Tentar novamente</button></div>}
    {data && <>
      <header className={hero}><small className={eyebrow}>{data.type === 'OFFICIAL_CHANNEL' ? 'Canal oficial' : 'Programa gratuito'}</small><h1 className={heroTitle}>{data.title}</h1><p>{data.institution} · {data.coverageType === 'NATIONAL' ? 'Todo o Brasil' : data.city}</p></header>
      <div className={layout}>
        <aside className={card}><h2>Contato</h2>
          {data.phone && <a href={'tel:' + data.phone.replace(/[^+0-9]/g, '')}>{data.phone}</a>}
          {data.whatsapp && <a href={'https://wa.me/' + data.whatsapp.replace(/\D/g, '')}>WhatsApp</a>}
          {data.email && <a href={'mailto:' + data.email}>{data.email}</a>}
          {website && <a href={website}>Site oficial</a>}
        </aside>
        <article className={card}><h2>Sobre o recurso</h2><p>{data.description}</p>
          <h2>Quem pode participar</h2><p>{data.eligibilityCriteria}</p>
          <h2>Como acessar</h2><p>{data.accessInstructions}</p>
        </article>
      </div>
    </>}
  </section>;
}
