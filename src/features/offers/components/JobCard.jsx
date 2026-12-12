import { Link } from 'react-router-dom';
import { categories } from '../../support/categories.js';
import { formatLocation, modalities } from '../labels.js';
import { card, eyebrow } from '../../../shared/styles/catalog.js';

export default function JobCard({ job }) {
  return <article className={card}>
    <small className={eyebrow}>Vaga de emprego · {categories[job.category] ?? job.category}</small>
    <h3>{job.title}</h3>
    <p>{[job.providerName, modalities[job.modality] ?? job.modality, formatLocation(job)].filter(Boolean).join(' · ')}</p>
    <Link to={'/servicos-e-vagas/vagas/' + job.id}>Visualizar detalhes →</Link>
  </article>;
}
