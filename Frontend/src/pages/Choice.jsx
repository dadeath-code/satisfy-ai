import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import ChoiceCard from '../components/ChoiceCard.jsx';
import Card from '../components/Card.jsx';
import { choiceCards } from '../data/content.js';

export default function Choice() {
  return (
    <div className="min-h-screen bg-soft transition-colors duration-300 ease-in-out dark:bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <section className="text-center">
          <span className="inline-flex rounded-full bg-gold/15 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-800 dark:text-gold">
            AI-driven orchestration
          </span>
          <h1 className="mx-auto mt-7 max-w-3xl text-5xl font-extrabold leading-tight text-navy dark:text-slate-100 md:text-6xl">
            Are you an individual or a business?
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400">
            Choose the experience designed for the way you move through premium hospitality.
          </p>
        </section>
        <section className="mt-16 grid gap-8 lg:grid-cols-2">
          {choiceCards.map((card) => (
            <ChoiceCard key={card.title} card={card} />
          ))}
        </section>
        <section className="mt-20 grid gap-8 lg:grid-cols-[2fr_1fr]">
          <Card className="bg-periwinkle p-8 dark:bg-slate-900 sm:p-12">
            <h2 className="text-3xl font-extrabold text-navy dark:text-slate-100">AI Concierge</h2>
            <p className="mt-5 max-w-3xl leading-8 text-slate-600 dark:text-slate-400">
              Our orchestration layer handles booking requests, contextual recommendations, and guest moments with near-zero latency.
            </p>
            <div className="mt-16 grid gap-4 sm:grid-cols-4">
              {['98% Accuracy', '24/7 Availability', '45+ Languages', '0.2s Response'].map((item) => {
                const [value, ...label] = item.split(' ');
                return (
                  <div key={item} className="rounded-xl bg-white p-5 transition-colors duration-300 dark:bg-slate-950">
                    <p className="text-2xl font-extrabold text-blue dark:text-skyblue">{value}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{label.join(' ')}</p>
                  </div>
                );
              })}
            </div>
          </Card>
          <Card className="bg-navy p-8 text-white dark:border-slate-700 dark:bg-slate-800 sm:p-12">
            <h2 className="text-3xl font-extrabold">Feedback Analysis</h2>
            <p className="mt-5 leading-7 text-white/70">
              Automatically synthesize thousands of guest reviews into operational insights.
            </p>
            <div className="mt-9 space-y-5">
              {['Service Quality', 'Cleanliness'].map((label) => (
                <div key={label} className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="mb-3 flex justify-between text-xs font-bold">
                    <span>{label}</span>
                    <span className="text-gold">Exceptional</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/15">
                    <div className="h-full w-[88%] rounded-full bg-gold" />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </section>
      </main>
      <Footer />
    </div>
  );
}
