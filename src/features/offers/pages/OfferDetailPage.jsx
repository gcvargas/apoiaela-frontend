import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { mockOffers } from '../data/mockOffers.js';
import styles from '../styles/OfferCatalogPage.module.css';

export default function OfferDetailPage() {
  const { id } = useParams();
  const [interestedOffer, setInterestedOffer] = useState(null);
  const offer = mockOffers.find((item) => item.id === id);
  return <section className={styles.page}>
    <Link to="/servicos-e-vagas">← Voltar para serviços e oportunidades</Link>
    {!offer ? <h1>Oportunidade indisponível</h1> : <>
      <header className={styles.hero}><small>{offer.type}</small><h1>{offer.title}</h1><p>{offer.institution} · {offer.mode} · {offer.city || 'Todo o Brasil'}</p></header>
      <div className={styles.layout}>
        <aside className={styles.card}><h2>Sobre o ofertante</h2><p>{offer.institution}</p><p>Oferta fictícia para demonstração.</p></aside>
        <article className={styles.card}><h2>Sobre a oportunidade</h2><p>{offer.description}</p>
          <h2>Para quem é</h2><p>{offer.requirements}</p>
          <button onClick={() => setInterestedOffer(id)}>Demonstrar interesse</button>
          {interestedOffer === id && <p role="status">Interesse simulado. Nenhuma mensagem foi enviada.</p>}
        </article>
      </div>
    </>}
  </section>;
}
