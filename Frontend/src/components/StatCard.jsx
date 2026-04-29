export default function StatCard({ stat }) {
  const Icon = stat.icon;

  return (
    <div className="rounded-[1.7rem] border border-white bg-white p-7 shadow-card transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
      <div className="mb-7 flex items-start justify-between">
        <div className="rounded-2xl bg-blue/10 p-4 text-blue dark:bg-skyblue/10 dark:text-skyblue">
          <Icon size={26} />
        </div>
        <span className="text-base font-semibold text-emerald-500">{stat.trend}</span>
      </div>
      <p className="text-sm font-semibold uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">{stat.label}</p>
      <p className="mt-2 text-2xl font-bold text-navy dark:text-slate-100">{stat.value}</p>
    </div>
  );
}
