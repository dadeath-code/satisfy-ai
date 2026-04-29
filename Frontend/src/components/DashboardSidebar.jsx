import { PlusCircle } from 'lucide-react';
import { sidebarItems } from '../data/content.js';

export default function DashboardSidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-slate-200 bg-white px-4 py-8 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-950 lg:block">
      <div className="mb-14 flex items-start gap-4 px-5">
        <div className="rounded-2xl bg-royal p-3 text-white shadow-soft dark:bg-skyblue dark:text-slate-950 dark:shadow-none">
          <span className="block h-6 w-6 rounded border-2 border-white dark:border-slate-950" />
        </div>
        <div>
          <p className="text-2xl font-extrabold leading-none text-navy dark:text-slate-100">SATISFY</p>
          <p className="mt-3 text-xl font-bold text-navy dark:text-slate-200">Business</p>
          <p className="text-lg text-slate-500 dark:text-slate-400">Premium Orchestration</p>
        </div>
      </div>
      <nav className="space-y-3">
        {sidebarItems.map(([label, Icon], index) => (
          <a
            href="/dashboard/business"
            key={label}
            className={`flex items-center gap-4 rounded-xl px-5 py-4 text-base font-semibold transition-colors duration-300 ${
              index === 0
                ? 'bg-slate-100 text-navy dark:bg-slate-900 dark:text-slate-100'
                : 'text-slate-500 hover:bg-mist hover:text-navy dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <Icon size={24} />
            {label}
          </a>
        ))}
      </nav>
      <button className="absolute bottom-8 left-4 right-4 flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-royal text-lg font-bold text-white shadow-soft transition duration-300 hover:bg-navy dark:bg-skyblue dark:text-slate-950 dark:shadow-none dark:hover:bg-blue">
        <PlusCircle size={22} />
        Add Property
      </button>
    </aside>
  );
}
