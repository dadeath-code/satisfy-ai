import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Card from './Card.jsx';

export default function ChoiceCard({ card }) {
  const Icon = card.icon;

  return (
    <Card className="group overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_80px_rgba(0,35,111,0.16)] dark:hover:border-slate-700 dark:hover:shadow-none">
      <div className="relative h-56 overflow-hidden">
        <img src={card.image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent transition-colors duration-300 dark:from-slate-900 dark:via-slate-900/20" />
        <div className="absolute left-7 top-7 rounded-2xl bg-white/75 p-3 text-navy shadow-soft backdrop-blur transition-colors duration-300 dark:bg-slate-950/75 dark:text-skyblue dark:shadow-none">
          <Icon size={24} />
        </div>
      </div>
      <div className="space-y-7 p-8">
        <div>
          <h3 className="text-3xl font-extrabold text-navy dark:text-slate-100">{card.title}</h3>
          <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-400">{card.subtitle}</p>
        </div>
        <div className="space-y-4">
          {card.points.map(([text, PointIcon]) => (
            <div key={text} className="flex items-center gap-3 text-sm text-ink dark:text-slate-300">
              <PointIcon className="text-blue dark:text-skyblue" size={18} />
              <span>{text}</span>
            </div>
          ))}
        </div>
        <Link
          to={card.to}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-navy px-5 text-sm font-bold text-white shadow-soft transition duration-300 hover:bg-royal dark:bg-skyblue dark:text-slate-950 dark:shadow-none dark:hover:bg-blue"
        >
          {card.action}
          <ArrowRight size={16} />
        </Link>
      </div>
    </Card>
  );
}
