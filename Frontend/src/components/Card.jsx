export default function Card({ children, className = '', as: Component = 'div' }) {
  return (
    <Component
      className={`rounded-[2rem] border border-white/80 bg-white shadow-card transition-colors duration-300 ease-in-out dark:border-slate-800 dark:bg-slate-900 dark:shadow-none ${className}`}
    >
      {children}
    </Component>
  );
}
