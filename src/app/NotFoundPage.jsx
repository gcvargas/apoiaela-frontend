import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section>
      <h1>Página não encontrada</h1>
      <p>O conteúdo que você procura não existe ou não está disponível.</p>
      <Link to="/">Voltar para o início</Link>
    </section>
  );
}
