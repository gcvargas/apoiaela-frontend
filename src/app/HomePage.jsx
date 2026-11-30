import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <section>
      <h1>Apoia Elas</h1>
      <p>Encontre apoio gratuito, serviços de profissionais e ONGs e vagas de emprego, sem precisar criar conta.</p>
      <div className="cards">
        <Link className="card" to="/apoio">
          <h2>Apoio gratuito</h2>
          <p>Programas gratuitos e canais oficiais de suporte.</p>
        </Link>
        <Link className="card" to="/servicos-e-vagas">
          <h2>Serviços e vagas</h2>
          <p>Serviços de profissionais e ONGs e oportunidades de emprego.</p>
        </Link>
      </div>
    </section>
  );
}
