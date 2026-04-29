import BusinessPortalLayout from '../components/BusinessPortalLayout.jsx';
import StatCard from '../components/StatCard.jsx';
import FeedbackChart from '../components/FeedbackChart.jsx';
import RecommendationCard from '../components/RecommendationCard.jsx';
import PropertyCard from '../components/PropertyCard.jsx';
import SystemStatus from '../components/SystemStatus.jsx';
import { recommendations, stats } from '../data/content.js';
// import {
//   analyzeFeedback,
//   sendBulkSMS,
// } from "../../services/api";


export default function BusinessDashboard() {
  return (
    <BusinessPortalLayout title="Dashboard Overview">
        <section className="grid gap-7 xl:grid-cols-3">
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </section>
        <section className="mt-9 grid gap-8 xl:grid-cols-[2fr_1fr]">
          <div className="space-y-8">
            <FeedbackChart />
            <div className="grid gap-8 md:grid-cols-2">
              <PropertyCard />
              <SystemStatus />
            </div>
          </div>
          <aside className="space-y-7">
            <section className="rounded-[1.7rem] border border-blue/20 bg-white p-7 shadow-card transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
              <h2 className="mb-7 text-2xl font-extrabold text-navy dark:text-slate-100">AI Recommendations</h2>
              <div className="space-y-5">
                {recommendations.map((item) => (
                  <RecommendationCard key={item.title} item={item} />
                ))}
              </div>
              <div className="mt-8 rounded-2xl bg-blue/10 p-5 text-sm text-navy transition-colors duration-300 dark:bg-skyblue/10 dark:text-slate-200">
                <p className="font-bold">4 Managers Online</p>
                <p className="mt-3 italic text-blue dark:text-skyblue">The new sentiment tracking has reduced response time by 45% this month.</p>
              </div>
            </section>
            <section className="rounded-[1.7rem] border border-white bg-white p-7 shadow-card transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
              <h2 className="mb-6 text-lg font-bold uppercase tracking-[0.08em] text-navy dark:text-slate-200">Upcoming Reviews</h2>
              {[
                ['Oct 24', 'Property Audit', 'The Grand Marquis'],
                ['Oct 28', 'Stakeholder Review', 'Quarterly Strategy'],
              ].map(([date, title, subtitle]) => (
                <div key={title} className="mb-5 flex items-center gap-5 last:mb-0">
                  <div className="rounded-xl bg-slate-100 px-4 py-3 text-center text-sm font-extrabold uppercase text-navy transition-colors duration-300 dark:bg-slate-950 dark:text-skyblue">
                    {date}
                  </div>
                  <div>
                    <p className="font-bold text-ink dark:text-slate-100">{title}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
                  </div>
                </div>
              ))}
            </section>
          </aside>
        </section>
    </BusinessPortalLayout>
  );
}
