import { Link } from 'react-router-dom';
import { categories } from '../../support/categories.js';
import { formatLocation, modalities } from '../labels.js';
import { button, card, eyebrow, hero, heroTitle, layout, page } from '../../../shared/styles/catalog.js';

export default function OfferDetails({ kind, request }) {
  const { data, loading, error, retry } = request;
  const isJob = kind === 'JOB';
  const unavailable = error?.status === 404 || error?.status === 400;

  return <section className={page}>
    <Link to="/servicos-e-vagas">← Voltar para serviços e vagas</Link>

    {loading && <p role="status">{isJob ? 'Carregando vaga…' : 'Carregando serviço…'}</p>}

    {unavailable && <div role="status">
      <h1>{isJob ? 'Vaga indisponível' : 'Serviço indisponível'}</h1>
      <p>{isJob ? 'Ela pode ter sido encerrada ou ainda não foi publicada.' : 'Ele pode ter sido encerrado ou ainda não foi publicado.'}</p>
    </div>}

    {error && !unavailable && <div role="alert">
      <p>Não foi possível carregar as informações.</p>
      <button className={button} onClick={retry}>Tentar novamente</button>
    </div>}

    {data && <>
      <header className={hero}>
        <small className={eyebrow}>
          {isJob ? 'Vaga de emprego' : 'Serviço'} · {categories[data.category] ?? data.category}
        </small>
        <h1 className={heroTitle}>{data.title}</h1>
        <p>{[data.providerName, modalities[data.modality] ?? data.modality, formatLocation(data)].filter(Boolean).join(' · ')}</p>
      </header>

      <div className={layout}>
        <aside className={card}>
          <h2>{isJob ? 'Empresa' : 'Quem oferece'}</h2>
          <p>{data.providerName}</p>
          {!isJob && data.professionalRegistration && <p>Registro profissional: {data.professionalRegistration}</p>}
        </aside>

        <article className={card}>
          <h2>{isJob ? 'Sobre a vaga' : 'Sobre o serviço'}</h2>
          <p className="whitespace-pre-line">{data.description}</p>

          {isJob && data.requirements && <>
            <h2>Requisitos</h2>
            <p className="whitespace-pre-line">{data.requirements}</p>
          </>}

          {!isJob && data.attendanceCriteria && <>
            <h2>Critérios de atendimento</h2>
            <p className="whitespace-pre-line">{data.attendanceCriteria}</p>
          </>}
        </article>
      </div>
    </>}
  </section>;
}
