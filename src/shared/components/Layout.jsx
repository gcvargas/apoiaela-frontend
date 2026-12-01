import { Outlet } from 'react-router-dom';
import SiteFooter from './SiteFooter.jsx';
import SiteHeader from './SiteHeader.jsx';
import styles from '../styles/components/Layout.module.css';

export default function Layout() {
  return (
    <>
      <a className={styles.skipLink} href="#main-content">Pular para o conteúdo</a>
      <SiteHeader />
      <main id="main-content" className={styles.main} tabIndex={-1}>
        <Outlet />
      </main>
      <SiteFooter />
    </>
  );
}
