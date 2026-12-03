import { Outlet } from 'react-router-dom';
import SiteFooter from './SiteFooter.jsx';
import SiteHeader from './SiteHeader.jsx';

export default function Layout() {
  return (
    <>
      <a className="absolute -top-16 left-4 z-10 bg-surface px-4 py-3 text-ink focus:top-4" href="#main-content">
        Pular para o conteúdo
      </a>
      <SiteHeader />
      <main
        id="main-content"
        className="mx-auto min-h-[60vh] w-[calc(100%-2rem)] max-w-content py-8 focus:outline-none md:w-[calc(100%-3rem)] md:py-12"
        tabIndex={-1}
      >
        <Outlet />
      </main>
      <SiteFooter />
    </>
  );
}
