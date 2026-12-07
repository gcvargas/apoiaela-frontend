import { Link } from 'react-router-dom';
import { card, eyebrow } from '../../../shared/styles/catalog.js';

export default function OfferCard({ offer }) {
  return <article className={card}>
    <small className={eyebrow}>{offer.type}</small>
    <h3>{offer.title}</h3>
    <p>{offer.institution}</p>
    <p>{offer.description}</p>
    <p>{offer.mode} · {offer.city || 'Todo o Brasil'}</p>
    <Link to={'/servicos-e-vagas/' + offer.id}>Visualizar detalhes →</Link>
  </article>;
}
