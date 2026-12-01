import { Link } from 'react-router-dom';
import { categories } from '../categories.js';
import styles from '../styles/SupportListPage.module.css';

export default function SupportCard({ program }) {
  return <article className={styles.card}>
    <small>{categories[program.category]}</small>
    <h3>{program.title}</h3>
    <p>{program.description}</p>
    <p>{program.institution} · {program.coverageType === 'NATIONAL' ? 'Todo o Brasil' : program.city} · {program.type === 'OFFICIAL_CHANNEL' ? 'Canal oficial' : 'Programa gratuito'}</p>
    <Link to={'/apoio/' + program.id}>Conhecer recurso →</Link>
  </article>;
}
