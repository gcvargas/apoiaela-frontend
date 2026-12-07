import { useSearchParams } from 'react-router-dom';
import { categories } from '../../support/categories.js';
import OfferCard from '../components/OfferCard.jsx';
import OfferFilters from '../components/OfferFilters.jsx';
import { mockOffers } from '../data/mockOffers.js';
import { card, grid, hero, heroTitle, layout, page } from '../../../shared/styles/catalog.js';

export default function OfferCatalogPage() {
  const [params, setParams] = useSearchParams();
  const matches = (key, value) => !params.get(key) || params.get(key) === value;
  const q = (params.get('q') || '').toLocaleLowerCase('pt-BR');
  const city = (params.get('city') || '').toLocaleLowerCase('pt-BR');
  const offers = mockOffers.filter((offer) =>
    matches('category', offer.category) && matches('type', offer.type) && matches('mode', offer.mode)
    && (!city || !offer.city || offer.city.toLocaleLowerCase('pt-BR').includes(city))
    && [offer.title, offer.description, offer.institution].join(' ').toLocaleLowerCase('pt-BR').includes(q)
  );

  function apply(event) {
    event.preventDefault();
    const next = new URLSearchParams();
    for (const [key, value] of new FormData(event.currentTarget)) {
      if (value.trim()) next.set(key, value.trim());
    }
    setParams(next);
  }

  return <section className={page}>
    <header className={hero}><h1 className={heroTitle}>Novas possibilidades para o seu caminho.</h1><p>Explore serviços, vagas e cursos que fortalecem sua autonomia.</p></header>
    <div className={layout}>
      <OfferFilters key={params.toString()} params={params} offers={mockOffers} categories={categories}
        className={card} onSubmit={apply} onClear={() => setParams({})} />
      <section>
        <h2>{offers.length} oportunidades encontradas</h2>
        {offers.length === 0 && <p role="status">Ainda não encontramos essa combinação. Tente remover um filtro ou buscar por outro termo.</p>}
        <div className={grid}>{offers.map((offer) => <OfferCard key={offer.id} offer={offer} />)}</div>
        <p>Organizações e ofertas fictícias para demonstração da experiência.</p>
      </section>
    </div>
  </section>;
}
