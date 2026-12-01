import { Link } from 'react-router-dom';
import styles from '../styles/OfferCatalogPage.module.css';

export default function OfferCard({ offer }) {
  return <article className={styles.card}>
    <small>{offer.type}</small>
    <h3>{offer.title}</h3>
    <p>{offer.institution}</p>
    <p>{offer.description}</p>
    <p>{offer.mode} · {offer.city || 'Todo o Brasil'}</p>
    <Link to={'/servicos-e-vagas/' + offer.id}>Visualizar detalhes →</Link>
  </article>;
}
