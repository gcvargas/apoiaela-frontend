import { NavLink, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <header className="header">
        <NavLink to="/" className="brand">Apoia Elas</NavLink>
        <nav aria-label="Navegação principal">
          <ul>
            <li><NavLink to="/apoio">Apoio gratuito</NavLink></li>
            <li><NavLink to="/servicos-e-vagas">Serviços e vagas</NavLink></li>
            <li><NavLink to="/entrar">Entrar</NavLink></li>
          </ul>
        </nav>
      </header>
      <main id="conteudo" className="container" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="footer">
        <p>Apoia Elas · MVP com dados fictícios</p>
      </footer>
    </>
  );
}
