export default function SupportSearch() {
  return (
    <form role="search" aria-label="Buscar recursos de apoio">
      <label htmlFor="support-search">Buscar por tema ou palavra-chave</label>
      <input id="support-search" name="q" type="search" />
      <button type="submit">Buscar</button>
    </form>
  );
}
