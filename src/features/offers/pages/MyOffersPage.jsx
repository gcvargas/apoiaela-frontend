import { Link } from 'react-router-dom';
import { getCurrentAccount } from '../../accounts/api.js';
import { button, card, heroTitle } from '../../../shared/styles/catalog.js';
import JobSubmissionForm from '../components/JobSubmissionForm.jsx';
import useOfferRequest from '../hooks/useOfferRequest.js';

export default function MyOffersPage() {
  const { data: account, loading, error, retry } = useOfferRequest(getCurrentAccount);
  const requiresCompanyLogin = error?.status === 401 || (account && account.accountType !== 'COMPANY');

  return (
    <section className="grid min-w-0 max-w-3xl gap-5">
      <h1 className={heroTitle}>Cadastrar uma vaga</h1>
      {loading && <p role="status">Verificando sua sessão…</p>}
      {requiresCompanyLogin && (
        <div className={card}>
          <p>Entre com uma conta de empresa para enviar vagas para análise.</p>
          <div className="flex flex-wrap gap-4">
            <Link to="/entrar?perfil=empresa">Entrar como empresa</Link>
            <Link to="/cadastro?perfil=empresa">Cadastrar empresa</Link>
          </div>
        </div>
      )}
      {error && !requiresCompanyLogin && (
        <div className={card} role="alert">
          <p>Não foi possível verificar sua sessão.</p>
          <button className={`${button} justify-self-start`} type="button" onClick={retry}>Tentar novamente</button>
        </div>
      )}
      {account?.accountType === 'COMPANY' && <JobSubmissionForm />}
    </section>
  );
}
