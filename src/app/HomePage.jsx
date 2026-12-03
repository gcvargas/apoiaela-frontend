import { Link } from 'react-router-dom';
import OfferCard from '../features/offers/components/OfferCard.jsx';
import { mockOffers } from '../features/offers/data/mockOffers.js';
import { categories } from '../features/support/categories.js';
import styles from './styles/HomePage.module.css';

const themes = ['PSYCHOLOGICAL', 'LEGAL', 'EDUCATION', 'EMPLOYMENT'];

export default function HomePage() {
  return <div className={styles.page}>
    <section className={styles.hero}>
      <div><small>JUNTAS, ABRIMOS CAMINHOS</small><h1>Conectando mulheres a oportunidades, apoio e novas possibilidades.</h1>
        <p>Um espaço seguro para encontrar acolhimento, fortalecer sua autonomia e dar o próximo passo. No seu tempo.</p>
        <div className={styles.actions}><Link to="/apoio">Encontrar apoio</Link><Link to="/servicos-e-vagas">Explorar oportunidades</Link></div>
        <p>Gratuito para você. Com respeito à sua privacidade.</p>
      </div>
      <aside><h2>O próximo capítulo começa com apoio.</h2><p>Cuidado, conhecimento e autonomia.</p>
        <Link to="/apoio?category=PSYCHOLOGICAL">Você merece ser ouvida →</Link>
        <Link to="/servicos-e-vagas">Novos caminhos, novas conquistas →</Link>
      </aside>
    </section>
    <section><h2>Cada mulher, um caminho. Apoio para todos eles.</h2>
      <div className={styles.themes}>{themes.map((theme) => <Link key={theme} to={'/apoio?category=' + theme}>{categories[theme]} →</Link>)}</div>
    </section>
    <section><h2>Seu próximo passo pode estar aqui.</h2>
      <div className={styles.cards}>{mockOffers.slice(0, 3).map((offer) => <OfferCard key={offer.id} offer={offer} />)}</div>
      <p><Link to="/servicos-e-vagas">Ver todas as oportunidades →</Link></p>
    </section>
    <section><h2>Apoio de verdade, em poucos passos.</h2><ol><li>Encontre o que precisa.</li><li>Conheça as possibilidades.</li><li>Dê o próximo passo.</li></ol></section>
    <section id="sobre" className={styles.commitment}><h2>Mais acesso. Mais autonomia.</h2><p>Uma rede feita para transformar caminhos.</p></section>
    <section className={styles.callout}><h2>Um novo caminho começa com você.</h2><Link to="/cadastro">Quero fazer parte →</Link></section>
  </div>;
}
