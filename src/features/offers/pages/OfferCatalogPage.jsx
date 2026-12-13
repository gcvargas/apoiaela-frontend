import { useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { categories } from '../../support/categories.js';
import { listJobs } from '../api.js';
import JobCard from '../components/JobCard.jsx';
import OfferFilters from '../components/OfferFilters.jsx';
import useOfferRequest from '../hooks/useOfferRequest.js';
import { button, card, grid, hero, heroTitle, layout, page } from '../../../shared/styles/catalog.js';

export default function OfferCatalogPage() {
  const [params, setParams] = useSearchParams();
  const city = params.get('city') || '';
  const category = params.get('category') || '';
  const load = useCallback((signal) => listJobs({ city, category, signal }), [city, category]);
  const { data, loading, error, retry } = useOfferRequest(load);
  const jobs = data || [];

  function apply(event) {
    event.preventDefault();
    const next = new URLSearchParams();
    for (const [key, value] of new FormData(event.currentTarget)) {
      if (value.trim()) next.set(key, value.trim());
    }
    setParams(next);
  }

  // US23: cidade e categoria seguem na URL ao ir para o apoio gratuito.
  const supportParams = new URLSearchParams();
  if (city) supportParams.set('city', city);
  if (category) supportParams.set('category', category);

  return <section className={page}>
    <header className={hero}>
      <h1 className={heroTitle}>Novas possibilidades para o seu caminho.</h1>
      <p>Encontre vagas de emprego publicadas por empresas.</p>
      <Link to="/minhas-ofertas">Cadastrar uma vaga</Link>
    </header>
    <div className={layout}>
      <OfferFilters key={params.toString()} city={city} category={category} categories={categories}
        className={card} onSubmit={apply} onClear={() => setParams({})} />
      <section className="grid content-start gap-5 *:m-0">
        <h2>Vagas para o seu momento</h2>
        {loading && <p role="status">Buscando vagas…</p>}
        {error && <div role="alert"><p>Não foi possível carregar as vagas. Seus filtros foram mantidos.</p><button className={button} onClick={retry}>Tentar novamente</button></div>}
        {data && <p role="status">{jobs.length === 1 ? '1 vaga encontrada' : jobs.length ? jobs.length + ' vagas encontradas' : 'Nenhuma vaga encontrada.'}</p>}
        {data && jobs.length === 0 && <p>
          {city || category
            ? 'Ainda não há vagas para essa combinação de filtros. Tente remover um filtro ou clique em "Limpar filtros".'
            : 'Ainda não há vagas publicadas. Volte em breve.'}
        </p>}
        {jobs.length > 0 && <div className={grid}>{jobs.map((job) => <JobCard key={job.id} job={job} />)}</div>}
        <p><Link to={'/apoio?' + supportParams}>Ver apoio gratuito</Link></p>
      </section>
    </div>
  </section>;
}
