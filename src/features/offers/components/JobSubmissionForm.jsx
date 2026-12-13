import { useState } from 'react';
import { button, card, input, label } from '../../../shared/styles/catalog.js';
import { categories } from '../../support/categories.js';
import { submitJob } from '../api.js';
import { modalities } from '../labels.js';

export default function JobSubmissionForm() {
  const [modality, setModality] = useState('');
  const [contactType, setContactType] = useState('EMAIL');
  const [submittedJob, setSubmittedJob] = useState(null);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const isRemote = modality === 'REMOTE';

  async function submit(event) {
    event.preventDefault();
    if (submitting) return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    const city = fields.get('city').trim();
    const state = fields.get('state').trim().toUpperCase();
    setError('');
    setSubmittedJob(null);

    if (Boolean(city) !== Boolean(state)) {
      setError('Preencha a cidade e a UF juntas.');
      return;
    }

    setSubmitting(true);
    try {
      const job = await submitJob({
        title: fields.get('title').trim(),
        category: fields.get('category'),
        description: fields.get('description').trim(),
        requirements: fields.get('requirements').trim(),
        modality,
        city: city || null,
        state: state || null,
        contactType,
        contactValue: fields.get('contactValue').trim(),
      });
      setSubmittedJob(job);
      form.reset();
      setModality('');
      setContactType('EMAIL');
    } catch (requestError) {
      setError(
        requestError.status === 401 || requestError.status === 403
          ? 'Entre novamente com uma conta de empresa para enviar a vaga.'
          : 'Não foi possível enviar a vaga. Confira os dados e tente novamente.',
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className={card} onSubmit={submit}>
      <p>A vaga ficará pendente até ser revisada pela equipe do ApoiaEla.</p>
      <label className={label}>
        Título da vaga
        <input className={input} name="title" required maxLength={150} />
      </label>
      <label className={label}>
        Categoria
        <select className={input} name="category" defaultValue="" required>
          <option value="" disabled>Selecione uma categoria</option>
          {Object.entries(categories).map(([value, name]) => <option key={value} value={value}>{name}</option>)}
        </select>
      </label>
      <label className={label}>
        Descrição
        <textarea className={input} name="description" rows={4} required />
      </label>
      <label className={label}>
        Requisitos
        <textarea className={input} name="requirements" rows={3} required />
      </label>
      <label className={label}>
        Modalidade
        <select className={input} value={modality} onChange={(event) => setModality(event.target.value)} required>
          <option value="" disabled>Selecione uma modalidade</option>
          {Object.entries(modalities).map(([value, name]) => <option key={value} value={value}>{name}</option>)}
        </select>
      </label>
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_7rem]">
        <label className={label}>
          Cidade{isRemote && ' (opcional)'}
          <input className={input} name="city" required={!isRemote} maxLength={100} />
        </label>
        <label className={label}>
          UF{isRemote && ' (opcional)'}
          <input className={input} name="state" required={!isRemote} pattern="[A-Za-z]{2}" maxLength={2} placeholder="RS" />
        </label>
      </div>
      <label className={label}>
        Canal de candidatura
        <select className={input} value={contactType} onChange={(event) => setContactType(event.target.value)}>
          <option value="EMAIL">E-mail</option>
          <option value="WEBSITE">Link de candidatura</option>
        </select>
      </label>
      <label className={label}>
        {contactType === 'EMAIL' ? 'E-mail para receber candidaturas' : 'Link para candidatura'}
        <input key={contactType} className={input} name="contactValue" type={contactType === 'EMAIL' ? 'email' : 'url'} required maxLength={500} />
      </label>
      <button className={`${button} justify-self-start disabled:cursor-wait disabled:opacity-70`} disabled={submitting}>
        {submitting ? 'Enviando…' : 'Enviar para análise'}
      </button>
      {error && <p role="alert">{error}</p>}
      {submittedJob && <p role="status"><strong>{submittedJob.title}</strong> foi enviada e está pendente de análise.</p>}
    </form>
  );
}
