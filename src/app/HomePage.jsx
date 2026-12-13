import { Link } from 'react-router-dom';

const lightLink = 'flex min-h-11 items-center rounded-md border border-line bg-white px-3 py-2 text-primary-dark no-underline hover:bg-secondary';
const panel = 'rounded-2xl p-6';
const supportNumbers = [
  {
    number: '190',
    title: 'Emergência imediata',
    description: 'Agressão acontecendo agora, ameaça grave ou risco imediato à vida.',
    urgent: true,
  },
  {
    number: '180',
    title: 'Orientação e acolhimento',
    description: 'Informações sobre direitos, medidas protetivas e serviços de apoio à mulher.',
  },
  {
    number: '188',
    title: 'Apoio emocional',
    description: 'Se quiser conversar, o CVV oferece escuta gratuita e sigilosa.',
    organization: 'Centro de Valorização da Vida',
  },
];

export default function HomePage() {
  return (
    <div className="grid gap-10">
      <div className="grid gap-y-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center lg:gap-x-12">
        <div>
          <small className="font-bold text-primary">JUNTAS, ABRIMOS CAMINHOS</small>
          <h1 className="mt-[0.6rem] mb-[1.3rem] text-[clamp(2rem,5vw,3.4rem)] leading-[1.05]">
            Conectando mulheres a oportunidades, apoio e novas possibilidades.
          </h1>
          <p>Consulte programas gratuitos e canais de atendimento sem precisar criar conta.</p>
        </div>

        <section className="lg:col-span-2" aria-labelledby="immediate-support-title">
          <h2 id="immediate-support-title">Você precisa de ajuda agora?</h2>
          <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
            {supportNumbers.map(({ number, title, description, organization, urgent }) => (
              <li
                key={number}
                className={`flex flex-col gap-3 rounded-xl border p-5 ${urgent ? 'border-red-300 bg-red-50' : 'border-line bg-surface'}`}
              >
                <h3 className="m-0">{title}</h3>
                <p className="m-0">{description}</p>
                {organization && <p className="m-0 text-sm">{organization}</p>}
                <a
                  href={`tel:${number}`}
                  className={`mt-auto inline-flex min-h-11 items-center justify-center rounded-md px-4 py-2.5 font-semibold text-white no-underline ${urgent ? 'bg-red-800 hover:bg-red-900' : 'bg-primary hover:bg-primary-dark'}`}
                >
                  Ligue {number}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <img
          src="/mulheres-sorrindo.jpg"
          alt="Três mulheres sorrindo em um parque"
          width={2048}
          height={1365}
          className="aspect-3/2 w-full rounded-2xl object-cover lg:col-start-2 lg:row-start-1"
        />
      </div>

      <section
        className={`${panel} grid gap-4 bg-primary-dark text-white`}
        aria-labelledby="volunteer-support-title"
      >
        <h2 id="volunteer-support-title" className="m-0">Atendimento voluntário</h2>
        <p className="m-0">Solicite apoio gratuito com profissionais voluntários do ApoiaEla.</p>
        <div className="grid max-w-xl gap-3 sm:grid-cols-2">
          <Link className={lightLink} to="/entrar?area=PSYCHOLOGICAL">Apoio psicológico</Link>
          <Link className={lightLink} to="/entrar?area=LEGAL">Apoio jurídico</Link>
        </div>
      </section>

      <section
        aria-labelledby="relationship-signs-title"
        className={`${panel} grid gap-4 border border-line bg-surface`}
      >
        <h2 id="relationship-signs-title" className="m-0">
          Estou vivendo uma relação que me faz mal?
        </h2>
        <p className="m-0">
          Às vezes, é difícil entender o que está acontecendo, especialmente quando momentos de carinho se misturam
          com controle, medo ou desrespeito. Algumas situações merecem atenção:
        </p>
        <ul className="m-0 list-disc space-y-2 pl-5">
          <li>A pessoa exige suas senhas, lê suas mensagens sem permissão ou quer saber onde você está o tempo todo.</li>
          <li>Você sente que precisa se afastar de pessoas queridas para evitar brigas.</li>
          <li>A pessoa te humilha, faz ameaças ou usa chantagem para influenciar suas decisões.</li>
          <li>A pessoa controla seu dinheiro ou tenta impedir você de estudar ou trabalhar.</li>
        </ul>
        <p className="m-0">
          Se alguma dessas situações parece familiar, você pode conversar sobre o que está vivendo, mesmo que ainda tenha dúvidas.
        </p>
        <a
          className="inline-flex min-h-11 items-center justify-self-start rounded-md bg-primary px-4 py-2.5 font-semibold text-white no-underline hover:bg-primary-dark"
          href="tel:180"
          aria-describedby="relationship-support-description"
        >
          Buscar orientação pelo 180
        </a>
        <p id="relationship-support-description" className="m-0 text-sm">
          Você pode ligar para tirar dúvidas e conhecer os serviços de apoio.
        </p>
      </section>

      <section className={`${panel} grid gap-4 bg-secondary`} aria-labelledby="volunteer-invitation-title">
        <h2 id="volunteer-invitation-title" className="m-0">Seja voluntária ou voluntário no ApoiaEla</h2>
        <p className="m-0">
          Se você atua em Psicologia ou na Advocacia, pode oferecer atendimento gratuito a mulheres que buscam apoio.
          Preencha seu cadastro com seus dados profissionais. Após a aprovação, você poderá receber solicitações da sua área.
        </p>
        <Link
          to="/cadastro?perfil=voluntario"
          className="inline-flex min-h-11 items-center justify-self-start rounded-md bg-primary px-4 py-2.5 font-semibold text-white no-underline hover:bg-primary-dark"
        >
          Quero me cadastrar como voluntário(a)
        </Link>
      </section>
    </div>
  );
}
