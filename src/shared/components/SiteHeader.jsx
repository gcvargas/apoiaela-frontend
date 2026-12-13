import { useRef, useState } from 'react';
import { NavLink, useNavigate, useSearchParams } from 'react-router-dom';
import { useAccountSession } from '../../features/accounts/AccountSession.jsx';

const link = 'navigation-link-highlight text-sm max-md:inline-flex max-md:min-h-11 max-md:items-center';
const navLink = ({ isActive }) =>
  `${link} ${isActive ? 'text-primary underline underline-offset-[0.35rem]' : 'text-muted no-underline'}`;

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [logoutError, setLogoutError] = useState('');
  const { account, logout } = useAccountSession();
  const navigate = useNavigate();
  const menuButton = useRef(null);
  // US23: ao trocar de área pública, cidade e categoria seguem na URL.
  const [params] = useSearchParams();
  const kept = new URLSearchParams();
  for (const key of ['city', 'category']) {
    if (params.get(key)) kept.set(key, params.get(key));
  }
  const query = kept.size ? '?' + kept : '';

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleMenuKeyDown(event) {
    if (event.key === 'Escape' && menuOpen) {
      event.preventDefault();
      closeMenu();
      menuButton.current?.focus();
    }
  }

  async function handleLogout() {
    if (isSigningOut) return;
    setIsSigningOut(true);
    setLogoutError('');
    try {
      await logout();
      closeMenu();
      navigate('/', { replace: true });
    } catch {
      setLogoutError('Não foi possível sair da conta. Tente novamente.');
    } finally {
      setIsSigningOut(false);
    }
  }

  const logoutButton = account && (
    <button
      type="button"
      className={`${link} w-fit cursor-pointer text-muted disabled:opacity-70`}
      onClick={handleLogout}
      disabled={isSigningOut}
    >
      {isSigningOut ? 'Saindo…' : 'Sair'}
    </button>
  );

  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex w-[calc(100%-2rem)] max-w-content flex-wrap items-center justify-between gap-3 py-3 md:min-h-16 md:flex-nowrap">
        <NavLink
          to="/"
          className="flex-none font-['Bricolage_Grotesque',sans-serif] text-[1.65rem] font-extrabold leading-none tracking-tight text-primary no-underline"
          onClick={closeMenu}
        >
          apoiaEla
        </NavLink>
        <button
          ref={menuButton}
          type="button"
          className="navigation-link-highlight inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold text-primary-dark md:hidden"
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          onKeyDown={handleMenuKeyDown}
        >
          <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={menuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 6h16M4 12h16M4 18h16'} />
          </svg>
          Menu
        </button>
        <nav
          id="mobile-navigation"
          className={`${menuOpen ? 'grid' : 'hidden'} basis-full gap-1 border-t border-line pt-2 md:hidden`}
          aria-label="Navegação principal"
          onKeyDown={handleMenuKeyDown}
        >
        
          <NavLink end to="/" className={navLink} onClick={closeMenu}>Início</NavLink>
          <NavLink to={'/apoio' + query} className={navLink} onClick={closeMenu}>Apoio gratuito</NavLink>
          <NavLink to={'/servicos-e-vagas' + query} className={navLink} onClick={closeMenu}>Vagas</NavLink>
          {account === null ? <NavLink to="/entrar" className={navLink} onClick={closeMenu}>Entrar</NavLink> : logoutButton}
        </nav>
        <nav
          className="hidden max-w-full items-center gap-4 py-2 md:flex md:whitespace-nowrap"
          aria-label="Navegação principal"
        >
          <NavLink end to="/" className={navLink}>Início</NavLink>
          <NavLink to={'/apoio' + query} className={navLink}>Apoio gratuito</NavLink>
          <NavLink to={'/servicos-e-vagas' + query} className={navLink}>Vagas</NavLink>
        </nav>
        <div className="ml-auto hidden items-center gap-4 whitespace-nowrap md:flex">
          {account === null ? <NavLink to="/entrar" className={`${link} text-muted no-underline`}>Entrar</NavLink> : logoutButton}
        </div>
      </div>
      {logoutError && <p role="alert" className="mx-auto w-[calc(100%-2rem)] max-w-content text-sm">{logoutError}</p>}
    </header>
  );
}
