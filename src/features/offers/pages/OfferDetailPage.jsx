import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { mockOffers } from '../data/mockOffers.js';
import { button, card, eyebrow, hero, heroTitle, layout, page } from '../../../shared/styles/catalog.js';

export default function OfferDetailPage() {
  const { id } = useParams();
  const [interestedOffer, setInterestedOffer] = useState(null);
  const offer = mockOffers.find((item) => item.id === id);
  return <section className={page}>
    <Link to="/servicos-e-vagas">← Voltar para serviços e oportunidades</Link>
    {!offer ? <h1>Oportunidade indisponível</h1> : <>
      <header className={hero}><small className={eyebrow}>{offer.type}</small><h1 className={heroTitle}>{offer.title}</h1><p>{offer.institution} · {offer.mode} · {offer.city || 'Todo o Brasil'}</p></header>
      <div className={layout}>
        <aside className={card}><h2>Sobre o ofertante</h2><p>{offer.institution}</p><p>Oferta fictícia para demonstração.</p></aside>
        <article className={card}><h2>Sobre a oportunidade</h2><p>{offer.description}</p>
          <h2>Para quem é</h2><p>{offer.requirements}</p>
          <button className={button} onClick={() => setInterestedOffer(id)}>Demonstrar interesse</button>
          {interestedOffer === id && <p role="status">Interesse simulado. Nenhuma mensagem foi enviada.</p>}
        </article>
      </div>
    </>}
  </section>;
}
