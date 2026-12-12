import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { volunteerSupportAreas } from '../../support/categories.js';

const panel = 'rounded-2xl p-[clamp(1.25rem,5vw,3rem)]';
const field = 'w-full rounded-md border border-line p-[0.65rem]';
const button = 'min-h-11 cursor-pointer rounded-md bg-primary text-white';

export default function AccountForm({ signup = false }) {
  const [params] = useSearchParams();
  const volunteerFlow = params.get('perfil') === 'voluntario';
  const selectedArea = volunteerFlow ? undefined : volunteerSupportAreas.find(({ value }) => value === params.get('area'));
  const accountQuery = new URLSearchParams();
  if (volunteerFlow) accountQuery.set('perfil', 'voluntario');
  if (selectedArea) accountQuery.set('area', selectedArea.value);
  const switchAccountPath = {
    pathname: signup ? '/entrar' : '/cadastro',
    search: accountQuery.toString(),
  };
  const signupTitle = volunteerFlow ? 'Cadastro de voluntariado' : 'Faça parte dessa rede.';
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  function submit(event) {
    event.preventDefault();
    event.currentTarget.reset();
    setShowPassword(false);
    setSubmitted(true);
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
      {!volunteerFlow && !selectedArea && (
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
      <p>Formulário demonstrativo. Use dados fictícios.</p>
      <form className="grid gap-4" onSubmit={submit}>
        {signup && <>
          {!selectedArea && !volunteerFlow && (
            <label className="grid gap-4">
              Como você quer participar?
              <select className={field} required defaultValue="">
                <option value="" disabled>Selecione uma opção</option>
                <option>Quero encontrar apoio</option>
                <option>Oferecer oportunidades</option>
              </select>
            </label>
          )}
          <label className="grid gap-4">Nome completo<input className={field} required autoComplete="name" /></label>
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
        <label className="grid gap-4">E-mail<input className={field} type="email" required autoComplete="email" /></label>
        <div className="grid gap-4">
          <label htmlFor="account-password">Senha</label>
          <div className="relative">
            <input
              id="account-password"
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
        {signup && <label className="grid gap-4"><span><input type="checkbox" required /> Confirmo que estou usando dados fictícios.</span></label>}
        <button className={button}>{signup ? 'Criar minha conta' : 'Entrar na minha conta'}</button>
        {submitted && <p role="status">Simulação concluída. A integração com contas ainda está pendente.</p>}
      </form>
      <Link className="mt-4 inline-block" to={switchAccountPath}>{signup ? 'Já tem uma conta? Entrar' : 'Criar conta gratuita'}</Link>
    </section>
  </div>;
}
