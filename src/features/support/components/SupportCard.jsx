export default function SupportCard({ program }) {
  if (!program) return null;
  return (
    <article>
      <h2>{program.title}</h2>
      {program.description && <p>{program.description}</p>}
      {/* TODO: categoria, acesso e link para detalhes. */}
    </article>
  );
}
