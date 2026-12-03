import { Link } from 'react-router-dom';

export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-surface">
      <div className="mx-auto grid w-[calc(100%-2rem)] max-w-content gap-3 py-8 text-sm text-muted md:grid-cols-[1fr_2fr] md:items-center">
        <Link className="text-[1.25rem] font-bold text-primary no-underline" to="/">ApoiaEla</Link>
        <p className="m-0">Conexões que acolhem. Possibilidades que transformam.</p>
        <nav className="flex flex-wrap gap-4" aria-label="Navegação do rodapé">
          <Link className="no-underline" to="/">Início</Link>
          <Link className="no-underline" to="/apoio">Apoio gratuito</Link>
          <Link className="no-underline" to="/servicos-e-vagas">Serviços e oportunidades</Link>
        </nav>
        <small className="border-t border-line pt-3 md:col-span-full">© {new Date().getFullYear()} ApoiaEla</small>
      </div>
    </footer>
  );
}
