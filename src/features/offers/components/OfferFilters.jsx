import { button, input, label } from '../../../shared/styles/catalog.js';

// US14: só cidade e categoria; os filtros de serviço (tipo e modalidade) saíram da área pública.
export default function OfferFilters({ city, category, categories, onSubmit, onClear, className }) {
  return <form className={className} onSubmit={onSubmit}>
    <h2>Encontre seu caminho</h2>
    <label className={label}>Categoria<select className={input} name="category" defaultValue={category}>
      <option value="">Todas as categorias</option>
      {Object.entries(categories).map(([key, text]) => <option key={key} value={key}>{text}</option>)}
    </select></label>
    <label className={label}>Cidade<input className={input} name="city" defaultValue={city} placeholder="Ex.: Canoas" /></label>
    <button className={button}>Aplicar filtros</button>
    <button className={button} type="button" onClick={onClear}>Limpar filtros</button>
  </form>;
}
