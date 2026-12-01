export default function OfferFilters({ params, offers, categories, onSubmit, onClear, className }) {
  const types = [...new Set(offers.map((offer) => offer.type))];
  const modes = [...new Set(offers.map((offer) => offer.mode))];
  return <form className={className} onSubmit={onSubmit}>
    <h2>Encontre seu caminho</h2>
    <label>Buscar oportunidade<input type="search" name="q" defaultValue={params.get('q') || ''} /></label>
    <label>Categoria<select name="category" defaultValue={params.get('category') || ''}>
      <option value="">Todas as categorias</option>
      {Object.entries(categories).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
    </select></label>
    <label>Localização<input name="city" defaultValue={params.get('city') || ''} placeholder="Todo o Brasil" /></label>
    <label>Tipo de oportunidade<select name="type" defaultValue={params.get('type') || ''}>
      <option value="">Todos os tipos</option>
      {types.map((type) => <option key={type}>{type}</option>)}
    </select></label>
    <label>Modalidade<select name="mode" defaultValue={params.get('mode') || ''}>
      <option value="">Todas as modalidades</option>
      {modes.map((mode) => <option key={mode}>{mode}</option>)}
    </select></label>
    <button>Aplicar filtros</button>
    <button type="button" onClick={(event) => { event.currentTarget.form.reset(); onClear(); }}>Limpar filtros</button>
  </form>;
}
