import { button, input, label } from '../../../shared/styles/catalog.js';

export default function OfferFilters({ params, offers, categories, onSubmit, onClear, className }) {
  const types = [...new Set(offers.map((offer) => offer.type))];
  const modes = [...new Set(offers.map((offer) => offer.mode))];
  return <form className={className} onSubmit={onSubmit}>
    <h2>Encontre seu caminho</h2>
    <label className={label}>Buscar oportunidade<input className={input} type="search" name="q" defaultValue={params.get('q') || ''} /></label>
    <label className={label}>Categoria<select className={input} name="category" defaultValue={params.get('category') || ''}>
      <option value="">Todas as categorias</option>
      {Object.entries(categories).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
    </select></label>
    <label className={label}>Localização<input className={input} name="city" defaultValue={params.get('city') || ''} placeholder="Todo o Brasil" /></label>
    <label className={label}>Tipo de oportunidade<select className={input} name="type" defaultValue={params.get('type') || ''}>
      <option value="">Todos os tipos</option>
      {types.map((type) => <option key={type}>{type}</option>)}
    </select></label>
    <label className={label}>Modalidade<select className={input} name="mode" defaultValue={params.get('mode') || ''}>
      <option value="">Todas as modalidades</option>
      {modes.map((mode) => <option key={mode}>{mode}</option>)}
    </select></label>
    <button className={button}>Aplicar filtros</button>
    <button className={button} type="button" onClick={(event) => { event.currentTarget.form.reset(); onClear(); }}>Limpar filtros</button>
  </form>;
}
