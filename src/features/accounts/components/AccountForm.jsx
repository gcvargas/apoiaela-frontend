import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { volunteerSupportAreas } from '../../support/categories.js';
import { useAccountSession } from '../AccountSession.jsx';
import { registerApplicant, registerCompany, registerVolunteer } from '../api.js';

const panel = 'rounded-2xl p-[clamp(1.25rem,5vw,3rem)]';
const field = 'w-full rounded-md border border-line p-[0.65rem]';
const button = 'min-h-11 cursor-pointer rounded-md bg-primary text-white';

export default function AccountForm({ signup = false }) {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { account: currentAccount, login } = useAccountSession();
  const account = signup ? null : currentAccount;
  const volunteerFlow = params.get('perfil') === 'voluntario';
  const companyFlow = params.get('perfil') === 'empresa';
  const registeringVolunteer = signup && volunteerFlow;
  const registeringCompany = signup && companyFlow;
  const selectedArea = volunteerFlow || companyFlow
    ? undefined
    : volunteerSupportAreas.find(({ value }) => value === params.get('area'));
  const registeringApplicant = signup && Boolean(selectedArea);
  const registeringAccount = registeringVolunteer || registeringCompany || registeringApplicant;
  const accountQuery = new URLSearchParams();
  if (volunteerFlow) accountQuery.set('perfil', 'voluntario');
  if (companyFlow) accountQuery.set('perfil', 'empresa');
  if (selectedArea) accountQuery.set('area', selectedArea.value);
  const switchAccountPath = {
    pathname: signup ? '/entrar' : '/cadastro',
    search: accountQuery.toString(),
  };
  const signupTitle = volunteerFlow ? 'Cadastro de voluntariado' : companyFlow ? 'Cadastrar empresa' : selectedArea ? 'Crie sua conta para solicitar apoio' : 'Faça parte dessa rede.';
  const requestsPath = selectedArea ? '/minhas-solicitacoes?area=' + selectedArea.value : '/minhas-solicitacoes';
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;

    if (signup && !registeringAccount) {
      form.reset();
      setShowPassword(false);
      setSubmitted(true);
      return;
    }

    const fields = new FormData(form);
    const credentials = {
      email: fields.get('email'),
      password: fields.get('password'),
    };
    setSubmitted(false);
    setSubmitError('');
    setIsSubmitting(true);

    try {
      if (registeringAccount) {
        const registration = { ...credentials, name: fields.get('name') };
        if (registeringVolunteer) {
          await registerVolunteer({
            ...registration,
            area: fields.get('area'),
            registration: fields.get('registration'),
          });
        } else if (registeringCompany) {
          await registerCompany({ ...registration, organizationName: fields.get('organizationName') });
        } else {
          await registerApplicant(registration);
        }
        setSubmitted(true);
      } else {
        const current = await login(credentials);
        if (current.accountType === 'APPLICANT' && selectedArea) {
          navigate(requestsPath, { replace: true });
          return;
        }
      }
      form.reset();
      setShowPassword(false);
    } catch (error) {
      if (registeringAccount) {
        setSubmitError(
          error.status === 409
            ? 'Este e-mail já está cadastrado.'
            : 'Não foi possível enviar seu cadastro. Confira os dados e tente novamente.',
        );
      } else {
        setSubmitError(
          error.status === 401
            ? 'Não foi possível entrar. Confira seu e-mail e sua senha.'
            : 'Não foi possível acessar sua conta agora. Tente novamente.',
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  }
  return <div className="grid gap-4 md:grid-cols-[2fr_3fr]">
    <aside className={`${panel} bg-primary-dark text-white`}>
      <strong>ApoiaEla</strong>
      {volunteerFlow && (
        <>
          <h2>Como funciona o voluntariado</h2>
          <p>Informe sua área e seu registro profissional. Após a análise e a aprovação do cadastro, você poderá acessar as solicitações da sua área.</p>
        </>
      )}
      {selectedArea && (
        <>
          <h2>Como funciona o pedido de apoio</h2>
          <ol className="space-y-3">
            <li>Crie uma conta gratuita com seu nome, e-mail e senha. Se já tiver conta, é só entrar.</li>
            <li>Preencha e envie o formulário de {selectedArea.label.toLocaleLowerCase('pt-BR')}.</li>
            <li>Acompanhe o pedido em <strong>Minhas solicitações</strong>. Após o aceite, você poderá ver quem vai atender você.</li>
          </ol>
        </>
      )}
      {companyFlow && (
        <>
          <h2>Publique vagas no ApoiaEla</h2>
          <p>Com uma conta de empresa, você pode enviar vagas para análise.</p>
        </>
      )}
      {!volunteerFlow && !companyFlow && !selectedArea && (
        <>
          <h2>Conexões que acolhem. Caminhos que fortalecem.</h2>
          <p>Um espaço para encontrar apoio e construir seu próximo capítulo.</p>
        </>
      )}
    </aside>
    <section className={`${panel} bg-white`}>
      <Link to="/">Voltar ao início</Link>
      <h1>{signup ? signupTitle : 'Que bom ter você aqui.'}</h1>
      {selectedArea && <p>{selectedArea.label}: {signup ? 'crie sua conta' : 'entre na sua conta'} para iniciar a solicitação.</p>}
      {signup && !registeringAccount && <p>Formulário demonstrativo. Use dados fictícios.</p>}
      <form className="grid gap-4" onSubmit={submit}>
        {signup && <>
          {!selectedArea && !registeringAccount && (
            <label className="grid gap-4">
              Como você quer participar?
              <select className={field} required defaultValue="">
                <option value="" disabled>Selecione uma opção</option>
                <option>Quero encontrar apoio</option>
                <option>Oferecer oportunidades</option>
              </select>
            </label>
          )}
          <label className="grid gap-4">Nome completo<input name="name" className={field} required maxLength={150} autoComplete="name" /></label>
          {registeringCompany && (
            <label className="grid gap-4">
              Nome da empresa (opcional)
              <input name="organizationName" className={field} maxLength={200} autoComplete="organization" />
            </label>
          )}
          {volunteerFlow && (
            <>
              <label className="grid gap-4">
                Área de atuação
                <select name="area" className={field} required defaultValue="">
                  <option value="" disabled>Selecione sua área</option>
                  <option value="PSYCHOLOGICAL">Psicologia</option>
                  <option value="LEGAL">Advocacia</option>
                </select>
              </label>
              <label className="grid gap-4">
                Registro profissional (CRP ou OAB)
                <input name="registration" className={field} required maxLength={100} />
              </label>
            </>
          )}
        </>}
        <label className="grid gap-4">E-mail<input name="email" className={field} type="email" required autoComplete="email" /></label>
        <div className="grid gap-4">
          <label htmlFor="account-password">Senha</label>
          <div className="relative">
            <input
              id="account-password"
              name="password"
              className={`${field} min-h-11 pr-12 [&::-ms-reveal]:hidden`}
              type={showPassword ? 'text' : 'password'}
              required
              minLength={signup ? 8 : undefined}
              pattern={signup ? '(?=.*[A-Za-z])(?=.*[0-9]).{8,}' : undefined}
              autoComplete={signup ? 'new-password' : 'current-password'}
              aria-describedby={signup ? 'password-hint' : undefined}
            />
            <button
              className="absolute inset-y-0 right-0 grid w-11 cursor-pointer place-items-center rounded-md text-primary-dark hover:bg-secondary"
              type="button"
              aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
              aria-controls="account-password"
              onClick={() => setShowPassword((visible) => !visible)}
            >
              <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z" />
                <circle cx="12" cy="12" r="2.5" />
                {showPassword && <path d="M3 3l18 18" />}
              </svg>
            </button>
          </div>
        </div>
        {signup && <small id="password-hint">Use pelo menos 8 caracteres, incluindo uma letra e um número.</small>}
        <button className={`${button} disabled:cursor-wait disabled:opacity-70`} disabled={isSubmitting}>
          {signup ? 'Criar minha conta' : 'Entrar na minha conta'}
        </button>
        {isSubmitting && <p role="status">{registeringAccount ? 'Enviando cadastro…' : 'Entrando…'}</p>}
        {submitError && <p role="alert">{submitError}</p>}
        {account && <p role="status">Você entrou como {account.name}.</p>}
        {account?.accountType === 'COMPANY' && <Link to="/minhas-ofertas">Cadastrar uma vaga</Link>}
        {account?.accountType === 'APPLICANT' && <Link to={requestsPath}>Minhas solicitações</Link>}
        {account?.accountType === 'VOLUNTEER' && <Link to="/fila-de-atendimento">Fila de atendimento</Link>}
        {account?.accountType === 'ADMIN' && <Link to="/moderacao">Moderação</Link>}
        {account && selectedArea && account.accountType !== 'APPLICANT' && (
          <p role="alert">Para solicitar apoio, entre com uma conta de solicitante.</p>
        )}
        {submitted && (
          <p role="status">
            {registeringVolunteer
              ? 'Cadastro enviado. Seu perfil está pendente de aprovação.'
              : registeringCompany
                ? 'Conta da empresa criada. Entre na sua conta para cadastrar uma vaga.'
                : registeringApplicant
                  ? 'Sua conta foi criada. Entre para enviar seu pedido de apoio.'
                : 'Simulação concluída. A integração com contas ainda está pendente.'}
          </p>
        )}
      </form>
      <Link className="mt-4 inline-block" to={switchAccountPath}>{signup ? (submitted && registeringApplicant ? 'Entrar para solicitar apoio' : 'Já tem uma conta? Entrar') : 'Criar conta gratuita'}</Link>
    </section>
  </div>;
}
