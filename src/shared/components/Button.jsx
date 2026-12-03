const variants = {
  primary: 'bg-primary text-surface',
  secondary: 'border-line bg-surface text-primary',
};

export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  className = '',
  ...props
}) {
  const classNames = [
    'min-h-11 cursor-pointer rounded-md border border-transparent px-4 py-2 font-semibold',
    variants[variant],
    className,
  ].filter(Boolean).join(' ');
  return <button className={classNames} type={type} {...props}>{children}</button>;
}
