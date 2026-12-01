import { NavLink } from 'react-router-dom';
import styles from '../styles/components/SiteHeader.module.css';

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <NavLink to="/" className={styles.brand}>ApoiaEla</NavLink>
        <nav className={styles.navigation} aria-label="Navegação principal">
          <NavLink end to="/" className={({ isActive }) => isActive ? styles.active : undefined}>Início</NavLink>
          <NavLink to="/apoio" className={({ isActive }) => isActive ? styles.active : undefined}>Apoio gratuito</NavLink>
          <NavLink to="/servicos-e-vagas" className={({ isActive }) => isActive ? styles.active : undefined}>Serviços e oportunidades</NavLink>
          <NavLink to="/#sobre">Sobre</NavLink>
        </nav>
        <div className={styles.actions}>
          <NavLink to="/entrar">Entrar</NavLink>
          <NavLink className={styles.signUp} to="/cadastro">Cadastrar</NavLink>
        </div>
      </div>
    </header>
  );
}
