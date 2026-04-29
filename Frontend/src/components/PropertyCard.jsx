import { Award } from 'lucide-react';
import { images } from '../data/content.js';

export default function PropertyCard() {
  return (
    <section className="rounded-[1.7rem] border border-white bg-white p-7 shadow-card transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
      <div className="mb-6 flex items-center gap-3 text-lg font-bold uppercase tracking-[0.08em] text-navy dark:text-slate-200">
        <Award size={22} />
        Top Performing Property
      </div>
      <div className="relative overflow-hidden rounded-2xl">
        <img src={images.resort} alt="The Azure Residences" className="h-40 w-full object-cover" />
        <span className="absolute right-4 top-4 rounded-full bg-white px-4 py-2 text-sm font-extrabold text-navy shadow-soft dark:bg-slate-950 dark:text-skyblue dark:shadow-none">
          Score: 9.8
        </span>
      </div>
      <h3 className="mt-6 text-2xl font-extrabold text-ink dark:text-slate-100">The Azure Residences</h3>
      <p className="mt-1 text-slate-500 dark:text-slate-400">Monte Carlo, Monaco</p>
    </section>
  );
}
