import { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from '../styles/AccountForm.module.css';

export default function AccountForm({ signup = false }) {
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  function submit(event) {
    event.preventDefault();
    event.currentTarget.reset();
    setShowPassword(false);
    setSubmitted(true);
  }
  return <div className={styles.layout}>
    <aside><strong>ApoiaEla</strong><h2>Conexões que acolhem. Caminhos que fortalecem.</h2><p>Um espaço para encontrar apoio e construir seu próximo capítulo.</p></aside>
    <section>
      <Link to="/">← Voltar ao início</Link>
      <h1>{signup ? 'Faça parte dessa rede.' : 'Que bom ter você aqui.'}</h1>
      <p>Formulário demonstrativo. Use dados fictícios.</p>
      <form onSubmit={submit}>
        {signup && <>
          <label>Como você quer participar?<select required defaultValue=""><option value="" disabled>Selecione uma opção</option><option>Quero encontrar apoio</option><option>Oferecer oportunidades</option></select></label>
          <label>Nome completo<input required autoComplete="name" /></label>
        </>}
        <label>E-mail<input type="email" required autoComplete="email" /></label>
        <label>Senha<input type={showPassword ? 'text' : 'password'} required minLength={signup ? 8 : undefined} pattern={signup ? '(?=.*[A-Za-z])(?=.*[0-9]).{8,}' : undefined} autoComplete={signup ? 'new-password' : 'current-password'} aria-describedby={signup ? 'password-hint' : undefined} /></label>
        {signup && <small id="password-hint">Use pelo menos 8 caracteres, incluindo uma letra e um número.</small>}
        <button type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? 'Ocultar senha' : 'Mostrar senha'}</button>
        {signup && <label><span><input type="checkbox" required /> Confirmo que estou usando dados fictícios.</span></label>}
        <button>{signup ? 'Criar minha conta' : 'Entrar na minha conta'}</button>
        {submitted && <p role="status">Simulação concluída. A integração com contas ainda está pendente.</p>}
      </form>
      <Link to={signup ? '/entrar' : '/cadastro'}>{signup ? 'Já tem uma conta? Entrar' : 'Criar conta gratuita'}</Link>
    </section>
  </div>;
}
