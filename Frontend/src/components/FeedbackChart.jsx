const bars = [42, 68, 58, 88, 73, 62, 98];
const labels = ['Mon', 'Tue', 'Wed', 'Fri', 'Sat', 'Sun', 'Now'];

export default function FeedbackChart() {
  return (
    <section className="rounded-[1.7rem] border border-white bg-white p-7 shadow-card transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-navy dark:text-slate-100">Feedback Analysis</h2>
          <p className="mt-2 text-lg text-slate-500 dark:text-slate-400">Sentiment trends across all properties</p>
        </div>
        <div className="flex rounded-xl bg-slate-50 p-1 transition-colors duration-300 dark:bg-slate-950">
          <button className="rounded-lg px-5 py-2 text-slate-600 dark:text-slate-400">Daily</button>
          <button className="rounded-lg bg-navy px-5 py-2 font-bold text-white dark:bg-skyblue dark:text-slate-950">Weekly</button>
        </div>
      </div>
      <div className="rounded-2xl bg-slate-50 p-6 transition-colors duration-300 dark:bg-slate-950">
        <div className="flex h-64 items-end justify-between gap-3">
          {bars.map((bar, index) => (
            <div key={labels[index]} className="group relative flex flex-1 flex-col items-center">
              {index === 3 && (
                <div className="absolute bottom-[9rem] z-10 w-56 rounded-xl bg-white px-5 py-4 text-sm shadow-soft dark:border dark:border-slate-700 dark:bg-slate-800 dark:shadow-none">
                  <p className="font-extrabold text-navy dark:text-slate-100">Peak Performance: Friday</p>
                  <p className="text-slate-500 dark:text-slate-400">98% Positive Sentiment</p>
                </div>
              )}
              <div
                style={{ height: `${bar}%` }}
                className={`w-full max-w-20 rounded-t-xl ${
                  index === 3 ? 'bg-royal dark:bg-skyblue' : index > 4 ? 'bg-skyblue' : 'bg-blue/35 dark:bg-skyblue/30'
                }`}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-9 grid grid-cols-3 divide-x divide-slate-200 text-center dark:divide-slate-800">
        <Metric label="Positive" value="88%" className="text-emerald-500" />
        <Metric label="Neutral" value="10%" className="text-slate-700 dark:text-slate-300" />
        <Metric label="Negative" value="2%" className="text-red-500" />
      </div>
    </section>
  );
}

function Metric({ label, value, className }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">{label}</p>
      <p className={`mt-2 text-2xl font-extrabold ${className}`}>{value}</p>
    </div>
  );
}
