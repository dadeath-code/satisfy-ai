export default function RecommendationCard({ item }) {
  return (
    <article
      className={`rounded-2xl bg-slate-50 p-6 transition-colors duration-300 dark:bg-slate-950 ${
        item.accent === 'gold' ? 'border-l-4 border-gold' : 'border-l-4 border-navy dark:border-skyblue'
      }`}
    >
      <h3 className="text-lg font-extrabold text-navy dark:text-slate-100">{item.title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">{item.copy}</p>
      <a href="/" className="mt-5 inline-flex text-sm font-bold text-blue dark:text-skyblue">
        {item.action} -&gt;
      </a>
    </article>
  );
}
