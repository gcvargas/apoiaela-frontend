import styles from '../styles/components/EmptyState.module.css';

export default function EmptyState({ title, description, action = null }) {
  return (
    <section className={styles.container} aria-live="polite" aria-labelledby="empty-state-title">
      <h2 id="empty-state-title">{title}</h2>
      {description && <p>{description}</p>}
      {action}
    </section>
  );
}
