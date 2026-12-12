import { NavLink, useSearchParams } from 'react-router-dom';

const link = 'navigation-link-highlight text-sm max-md:inline-flex max-md:min-h-11 max-md:items-center';
const navLink = ({ isActive }) =>
  `${link} ${isActive ? 'text-primary underline underline-offset-[0.35rem]' : 'text-muted no-underline'}`;

export default function SiteHeader() {
  // US23: ao trocar de área pública, cidade e categoria seguem na URL.
  const [params] = useSearchParams();
  const kept = new URLSearchParams();
  for (const key of ['city', 'category']) {
    if (params.get(key)) kept.set(key, params.get(key));
  }
  const query = kept.size ? '?' + kept : '';

  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex w-[calc(100%-2rem)] max-w-content flex-wrap items-center gap-3 py-3 md:min-h-16 md:flex-nowrap md:justify-between">
        <NavLink
          to="/"
          className="flex-[1_0_100%] font-['Bricolage_Grotesque',sans-serif] text-[1.65rem] font-extrabold leading-none tracking-tight text-primary no-underline md:flex-none"
        >
          apoiaEla
        </NavLink>
        <nav
          className="flex max-w-full flex-wrap items-center gap-4 py-2 md:flex-nowrap md:whitespace-nowrap"
          aria-label="Navegação principal"
        >
          <NavLink end to="/" className={navLink}>Início</NavLink>
          <NavLink to={'/apoio' + query} className={navLink}>Apoio gratuito</NavLink>
          <NavLink to={'/servicos-e-vagas' + query} className={navLink}>Vagas</NavLink>
        </nav>
        <div className="ml-auto flex items-center gap-4 whitespace-nowrap">
          <NavLink to="/entrar" className={`${link} text-muted no-underline`}>Entrar</NavLink>
        </div>
      </div>
    </header>
  );
}
