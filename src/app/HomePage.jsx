import { Link } from 'react-router-dom';
import OfferCard from '../features/offers/components/OfferCard.jsx';
import { mockOffers } from '../features/offers/data/mockOffers.js';
import { categories } from '../features/support/categories.js';

const themes = ['PSYCHOLOGICAL', 'LEGAL', 'EDUCATION', 'EMPLOYMENT'];
const lightLink = 'my-2 block rounded-md border border-line bg-white p-[0.7rem] text-primary-dark no-underline';
const panel = 'rounded-2xl p-6';

export default function HomePage() {
  return (
    <div className="grid gap-10">
      <section className="grid gap-4 md:grid-cols-[3fr_2fr] md:items-center md:gap-12">
        <div>
          <small className="font-bold text-primary">JUNTAS, ABRIMOS CAMINHOS</small>
          <h1 className="mt-[0.6rem] mb-[1.3rem] text-[clamp(2rem,5vw,3.4rem)] leading-[1.05]">
            Conectando mulheres a oportunidades, apoio e novas possibilidades.
          </h1>
          <p>Um espaço seguro para encontrar acolhimento, fortalecer sua autonomia e dar o próximo passo. No seu tempo.</p>
          <div className="flex flex-wrap gap-3">
            <Link className="block rounded-md bg-primary p-[0.7rem] text-white no-underline" to="/apoio">Encontrar apoio</Link>
            <Link className="block rounded-md bg-primary p-[0.7rem] text-white no-underline" to="/servicos-e-vagas">Explorar oportunidades</Link>
          </div>
          <p>Gratuito para você. Com respeito à sua privacidade.</p>
        </div>
        <aside className={`${panel} bg-primary-dark text-white`}>
          <h2>O próximo capítulo começa com apoio.</h2>
          <p>Cuidado, conhecimento e autonomia.</p>
          <Link className={lightLink} to="/apoio?category=PSYCHOLOGICAL">Você merece ser ouvida →</Link>
          <Link className={lightLink} to="/servicos-e-vagas">Novos caminhos, novas conquistas →</Link>
        </aside>
      </section>

      <section>
        <h2>Cada mulher, um caminho. Apoio para todos eles.</h2>
        <div className="grid gap-4 md:grid-cols-4">
          {themes.map((theme) => (
            <Link key={theme} className={lightLink} to={'/apoio?category=' + theme}>{categories[theme]} →</Link>
          ))}
        </div>
      </section>

      <section>
        <h2>Seu próximo passo pode estar aqui.</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {mockOffers.slice(0, 3).map((offer) => <OfferCard key={offer.id} offer={offer} />)}
        </div>
        <p><Link to="/servicos-e-vagas">Ver todas as oportunidades →</Link></p>
      </section>

      <section>
        <h2>Apoio de verdade, em poucos passos.</h2>
        <ol>
          <li>Encontre o que precisa.</li>
          <li>Conheça as possibilidades.</li>
          <li>Dê o próximo passo.</li>
        </ol>
      </section>

      <section id="sobre" className={`${panel} bg-primary-dark text-white`}>
        <h2>Mais acesso. Mais autonomia.</h2>
        <p>Uma rede feita para transformar caminhos.</p>
      </section>

      <section className={`${panel} bg-secondary`}>
        <h2>Um novo caminho começa com você.</h2>
        <Link to="/cadastro">Quero fazer parte →</Link>
      </section>
    </div>
  );
}
