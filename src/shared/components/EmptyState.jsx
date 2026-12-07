export default function EmptyState({ title, description, action = null }) {
  return (
    <section
      className="rounded-xl border border-line bg-surface p-6"
      aria-live="polite"
      aria-labelledby="empty-state-title"
    >
      <h2 id="empty-state-title">{title}</h2>
      {description && <p>{description}</p>}
      {action}
    </section>
  );
}
