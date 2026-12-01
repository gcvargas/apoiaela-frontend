import styles from '../styles/components/Button.module.css';

export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  className = '',
  ...props
}) {
  const classNames = [styles.button, styles[variant], className].filter(Boolean).join(' ');
  return <button className={classNames} type={type} {...props}>{children}</button>;
}
