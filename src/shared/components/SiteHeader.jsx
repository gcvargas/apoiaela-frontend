import { NavLink } from 'react-router-dom';

const link = 'text-sm no-underline max-md:inline-flex max-md:min-h-11 max-md:items-center';
const navLink = ({ isActive }) =>
  `${link} ${isActive ? 'text-primary underline underline-offset-[0.35rem]' : 'text-muted'}`;

export default function SiteHeader() {
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex w-[calc(100%-2rem)] max-w-content flex-wrap items-center gap-3 py-3 md:min-h-16 md:flex-nowrap md:justify-between">
        <NavLink to="/" className="flex-[1_0_100%] text-[1.25rem] font-bold text-primary no-underline md:flex-none">
          ApoiaEla
        </NavLink>
        <nav
          className="flex max-w-full flex-wrap items-center gap-4 py-2 md:flex-nowrap md:whitespace-nowrap"
          aria-label="Navegação principal"
        >
          <NavLink end to="/" className={navLink}>Início</NavLink>
          <NavLink to="/apoio" className={navLink}>Apoio gratuito</NavLink>
          <NavLink to="/servicos-e-vagas" className={navLink}>Serviços e oportunidades</NavLink>
          <NavLink to="/#sobre" className={`${link} text-muted`}>Sobre</NavLink>
        </nav>
        <div className="ml-auto flex items-center gap-4 whitespace-nowrap">
          <NavLink to="/entrar" className={`${link} text-muted`}>Entrar</NavLink>
          <NavLink to="/cadastro" className={`${link} rounded-md bg-primary px-3 py-2 text-surface`}>Cadastrar</NavLink>
        </div>
      </div>
    </header>
  );
}
