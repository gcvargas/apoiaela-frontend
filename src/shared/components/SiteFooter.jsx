import { Link } from 'react-router-dom';

export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-surface">
      <div className="mx-auto grid w-[calc(100%-2rem)] max-w-content gap-3 py-8 text-sm text-muted md:grid-cols-[1fr_2fr] md:items-center">
        <Link
          className="font-['Bricolage_Grotesque',sans-serif] text-[1.65rem] font-extrabold leading-none tracking-tight text-primary no-underline"
          to="/"
        >
          apoiaEla
        </Link>
        <p className="m-0">Conexões que acolhem. Possibilidades que transformam.</p>
        <nav className="flex flex-wrap gap-4" aria-label="Navegação do rodapé">
          <Link className="navigation-link-highlight no-underline" to="/">Início</Link>
          <Link className="navigation-link-highlight no-underline" to="/apoio">Apoio gratuito</Link>
          <Link className="navigation-link-highlight no-underline" to="/servicos-e-vagas">Vagas</Link>
        </nav>
        <small className="border-t border-line pt-3 md:col-span-full">© {new Date().getFullYear()} <address></address><abbr title=""></abbr>apoiaEla</small>
      </div>
    </footer>
  );
}
