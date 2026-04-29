import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const styles = {
  primary:
    'bg-royal text-white shadow-soft hover:-translate-y-0.5 hover:bg-navy focus-visible:outline-navy dark:bg-skyblue dark:text-slate-950 dark:shadow-none dark:hover:bg-blue',
  secondary:
    'border border-slate-300 bg-white/70 text-ink hover:-translate-y-0.5 hover:border-royal hover:text-royal focus-visible:outline-royal dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-skyblue dark:hover:text-skyblue',
  ghost: 'text-royal hover:bg-periwinkle/60 focus-visible:outline-royal dark:text-skyblue dark:hover:bg-slate-800',
};

export default function Button({
  children,
  to,
  href,
  type = 'button',
  variant = 'primary',
  className = '',
  icon = true,
  onClick,
}) {
  const classes = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${styles[variant]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {icon && <ArrowRight size={16} strokeWidth={2.3} />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
