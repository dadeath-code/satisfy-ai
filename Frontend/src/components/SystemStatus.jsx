import { Zap } from 'lucide-react';
import { statusRows } from '../data/content.js';

export default function SystemStatus() {
  return (
    <section className="rounded-[1.7rem] border border-navy/20 bg-royal p-7 text-white shadow-card transition-colors duration-300 dark:border-slate-700 dark:bg-slate-800 dark:shadow-none">
      <div className="mb-8 flex items-center gap-3 text-xl font-semibold">
        <Zap size={22} />
        System Status
      </div>
      <div className="space-y-5">
        {statusRows.map((row) => (
          <div key={row} className="flex items-center justify-between border-b border-white/12 pb-5">
            <span>{row}</span>
            <span className="h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(52,211,153,0.9)]" />
          </div>
        ))}
        <div className="flex justify-between pt-2 text-sm">
          <span>Last Sync</span>
          <span className="text-white/70">Just now</span>
        </div>
      </div>
      <button className="mt-8 min-h-12 w-full rounded-xl border border-white/25 bg-white/10 font-bold transition-colors hover:bg-white/15">
        View Detailed Logs
      </button>
    </section>
  );
}
