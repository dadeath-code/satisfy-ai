import { HelpCircle, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AuthLayout({
  children,
  image,
  badge,
  title,
  copy,
  stats,
  compact = false,
}) {
  return (
    <main className="min-h-screen bg-soft transition-colors duration-300 ease-in-out dark:bg-slate-950">
      <div className={`grid min-h-screen ${compact ? 'lg:grid-cols-[1fr_1.1fr]' : 'lg:grid-cols-2'}`}>
        <section
          className="luxury-image relative hidden min-h-screen overflow-hidden lg:block"
          style={{ backgroundImage: `url(${image})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-navy/95 via-royal/82 to-blue/58 dark:from-slate-950/96 dark:via-royal/76 dark:to-blue/44" />
          <div className="relative z-10 flex h-full flex-col justify-between p-16 text-white">
            <div>
              <Link to="/" className="text-6xl font-extrabold tracking-tight">
                SATISFY
              </Link>
              <div className="mt-14 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-5 py-3 text-sm font-bold uppercase tracking-[0.16em] backdrop-blur">
                <Sparkles size={17} className="text-gold" />
                {badge}
              </div>
            </div>
            <div className="max-w-xl">
              <h1 className="text-5xl font-extrabold leading-tight">{title}</h1>
              <p className="mt-6 text-2xl leading-10 text-white/82">{copy}</p>
              {stats && (
                <div className="mt-14 flex gap-16">
                  {stats.map((item) => (
                    <div key={item.label}>
                      <p className="text-4xl font-extrabold">{item.value}</p>
                      <p className="text-sm font-bold uppercase tracking-[0.16em] text-white/70">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
        <section className="flex min-h-screen flex-col items-center justify-center px-5 py-12 sm:px-8">
          <Link to="/" className="mb-8 text-4xl font-extrabold text-navy dark:text-slate-100 lg:hidden">
            SATISFY
          </Link>
          {children}
          <div className="mt-9 flex flex-wrap justify-center gap-7 text-xs font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-500">
            <a href="/">Privacy</a>
            <a href="/">Terms</a>
            <span>(c) 2024 SATISFY</span>
          </div>
          <a
            href="/"
            className="fixed bottom-8 right-8 hidden items-center gap-3 rounded-full border border-slate-200 bg-white px-6 py-4 text-sm font-bold text-navy shadow-card transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:shadow-none lg:flex"
          >
            <HelpCircle size={22} />
            Concierge Support
          </a>
        </section>
      </div>
    </main>
  );
}
