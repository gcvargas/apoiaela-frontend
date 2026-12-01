import { Link } from 'react-router-dom';
import styles from '../styles/components/SiteFooter.module.css';

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <Link className={styles.brand} to="/">ApoiaEla</Link>
        <p>Conexões que acolhem. Possibilidades que transformam.</p>
        <nav aria-label="Navegação do rodapé">
          <Link to="/">Início</Link>
          <Link to="/apoio">Apoio gratuito</Link>
          <Link to="/servicos-e-vagas">Serviços e oportunidades</Link>
        </nav>
        <small>© {new Date().getFullYear()} ApoiaEla</small>
      </div>
    </footer>
  );
}
