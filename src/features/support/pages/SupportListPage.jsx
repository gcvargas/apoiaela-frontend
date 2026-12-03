import { useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { listSupportPrograms } from '../api.js';
import { categories } from '../categories.js';
import SupportCard from '../components/SupportCard.jsx';
import useSupportPrograms from '../hooks/useSupportPrograms.js';
import { button, card, eyebrow, grid, hero, heroTitle, input, label, layout, page } from '../../../shared/styles/catalog.js';

export default function SupportListPage() {
  const [params, setParams] = useSearchParams();
  const city = params.get('city') || '';
  const category = params.get('category') || '';
  const keyword = params.get('q') || '';
  const type = params.get('type') || '';
  const load = useCallback((signal) => listSupportPrograms({ city, category, signal }), [city, category]);
  const { data, loading, error, retry } = useSupportPrograms(load);
  const programs = (data || []).filter((program) =>
    (!type || program.type === type) &&
    [program.title, program.description, program.institution].join(' ').toLocaleLowerCase('pt-BR').includes(keyword.toLocaleLowerCase('pt-BR'))
  );
  function apply(event) {
    event.preventDefault();
    const next = new URLSearchParams();
    for (const [key, value] of new FormData(event.currentTarget)) {
      if (value.trim()) next.set(key, value.trim());
    }
    setParams(next);
  }
  const offerParams = new URLSearchParams();
  if (city) offerParams.set('city', city);
  if (category) offerParams.set('category', category);
  return <section className={page}>
    <header className={hero}>
      <small className={eyebrow}>APOIO GRATUITO</small>
      <h1 className={heroTitle}>O apoio que você precisa, no seu tempo.</h1>
      <p>Informação confiável, cuidado e recursos para fortalecer suas escolhas. Sem custo.</p>
    </header>
    <div className={layout}>
      <form key={params.toString()} onSubmit={apply} className={card}>
        <h2>Refine sua busca</h2>
        <label className={label}>Buscar por tema ou palavra-chave<input className={input} name="q" type="search" defaultValue={keyword} /></label>
        <label className={label}>Tema<select className={input} name="category" defaultValue={category}>
          <option value="">Todos os temas</option>
          {Object.entries(categories).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select></label>
        <label className={label}>Tipo de apoio<select className={input} name="type" defaultValue={type}>
          <option value="">Todos os tipos</option>
          <option value="FREE_PROGRAM">Programas gratuitos</option>
          <option value="OFFICIAL_CHANNEL">Canais oficiais</option>
        </select></label>
        <label className={label}>Cidade<input className={input} name="city" defaultValue={city} placeholder="Ex.: Canoas" /></label>
        <button className={button}>Aplicar filtros</button>
        <button className={button} type="button" onClick={(event) => { event.currentTarget.form.reset(); setParams({}); }}>Limpar filtros</button>
      </form>
      <section>
        <h2>Recursos para o seu momento</h2>
        {loading && <p role="status">Buscando recursos…</p>}
        {error && <div role="alert"><p>Não foi possível carregar os recursos. Seus filtros foram mantidos.</p><button className={button} onClick={retry}>Tentar novamente</button></div>}
        {data && <p role="status">{programs.length ? programs.length + ' recursos encontrados' : 'Ainda não encontramos essa combinação.'}</p>}
        <div className={grid}>{programs.map((program) => <SupportCard key={program.id} program={program} />)}</div>
        <p><Link to={'/servicos-e-vagas?' + offerParams}>Ver serviços de profissionais e ONGs →</Link></p>
      </section>
    </div>
  </section>;
}
