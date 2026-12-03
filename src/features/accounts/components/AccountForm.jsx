import { useState } from 'react';
import { Link } from 'react-router-dom';

const panel = 'rounded-2xl p-[clamp(1.25rem,5vw,3rem)]';
const field = 'w-full rounded-md border border-line p-[0.65rem]';
const button = 'min-h-11 cursor-pointer rounded-md bg-primary text-white';

export default function AccountForm({ signup = false }) {
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  function submit(event) {
    event.preventDefault();
    event.currentTarget.reset();
    setShowPassword(false);
    setSubmitted(true);
  }
  return <div className="grid gap-4 md:grid-cols-[2fr_3fr]">
    <aside className={`${panel} bg-primary-dark text-white`}><strong>ApoiaEla</strong><h2>Conexões que acolhem. Caminhos que fortalecem.</h2><p>Um espaço para encontrar apoio e construir seu próximo capítulo.</p></aside>
    <section className={`${panel} bg-white`}>
      <Link to="/">← Voltar ao início</Link>
      <h1>{signup ? 'Faça parte dessa rede.' : 'Que bom ter você aqui.'}</h1>
      <p>Formulário demonstrativo. Use dados fictícios.</p>
      <form className="grid gap-4" onSubmit={submit}>
        {signup && <>
          <label className="grid gap-4">Como você quer participar?<select className={field} required defaultValue=""><option value="" disabled>Selecione uma opção</option><option>Quero encontrar apoio</option><option>Oferecer oportunidades</option></select></label>
          <label className="grid gap-4">Nome completo<input className={field} required autoComplete="name" /></label>
        </>}
        <label className="grid gap-4">E-mail<input className={field} type="email" required autoComplete="email" /></label>
        <label className="grid gap-4">Senha<input className={field} type={showPassword ? 'text' : 'password'} required minLength={signup ? 8 : undefined} pattern={signup ? '(?=.*[A-Za-z])(?=.*[0-9]).{8,}' : undefined} autoComplete={signup ? 'new-password' : 'current-password'} aria-describedby={signup ? 'password-hint' : undefined} /></label>
        {signup && <small id="password-hint">Use pelo menos 8 caracteres, incluindo uma letra e um número.</small>}
        <button className={button} type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? 'Ocultar senha' : 'Mostrar senha'}</button>
        {signup && <label className="grid gap-4"><span><input type="checkbox" required /> Confirmo que estou usando dados fictícios.</span></label>}
        <button className={button}>{signup ? 'Criar minha conta' : 'Entrar na minha conta'}</button>
        {submitted && <p role="status">Simulação concluída. A integração com contas ainda está pendente.</p>}
      </form>
      <Link className="mt-4 inline-block" to={signup ? '/entrar' : '/cadastro'}>{signup ? 'Já tem uma conta? Entrar' : 'Criar conta gratuita'}</Link>
    </section>
  </div>;
}
