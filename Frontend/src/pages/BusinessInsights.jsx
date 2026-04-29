import { ArrowRight, BarChart3, TrendingUp, UsersRound } from 'lucide-react';
import BusinessPortalLayout from '../components/BusinessPortalLayout.jsx';
import Card from '../components/Card.jsx';

const stats = [
  ['CSAT Score', '98.4%', '+4.2%', TrendingUp],
  ['Total Reviews', '1,284', '+186', BarChart3],
  ['Sentiment Ratio', '88% Positive', '+6%', UsersRound],
  ['Engagement', '42.5k', '+12.8%', TrendingUp],
];

const trendBars = [
  ['Mon', 46],
  ['Tue', 58],
  ['Wed', 66],
  ['Thu', 74],
  ['Fri', 83],
  ['Sat', 96],
  ['Sun', 71],
];

const aiInsights = [
  'High demand on weekends: premium suite inquiries rise 31% from Friday evening.',
  'Room Service Sentiment: late-night response time is the strongest predictor of critical reviews.',
];

const recommendations = [
  'Optimize staffing for Saturday arrivals between 3 PM and 7 PM.',
  'Enhance Valet Workflow with pre-arrival vehicle prompts for VIP guests.',
];

export default function BusinessInsights() {
  return (
    <BusinessPortalLayout title="Insights & Analytics">
      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label, value, trend, Icon]) => (
          <Card key={label} className="p-6">
            <div className="mb-7 flex items-start justify-between">
              <div className="rounded-2xl bg-blue/10 p-3 text-blue dark:bg-skyblue/10 dark:text-skyblue">
                <Icon size={24} />
              </div>
              <span className="text-sm font-bold text-emerald-500">{trend}</span>
            </div>
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">{label}</p>
            <p className="mt-2 text-2xl font-extrabold text-navy dark:text-slate-100">{value}</p>
          </Card>
        ))}
      </section>

      <section className="mt-8 grid gap-8 xl:grid-cols-[1.55fr_0.9fr]">
        <Card className="p-7">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold text-navy dark:text-slate-100">Feedback Trends</h2>
              <p className="mt-2 text-slate-500 dark:text-slate-400">Guest sentiment volume across the week.</p>
            </div>
            <div className="flex rounded-2xl bg-slate-100 p-1 dark:bg-slate-950">
              {['Week', 'Month', 'Year'].map((item, index) => (
                <button
                  key={item}
                  className={`rounded-xl px-4 py-2 text-sm font-bold ${
                    index === 0 ? 'bg-navy text-white dark:bg-skyblue dark:text-slate-950' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-[1.5rem] bg-slate-50 p-6 dark:bg-slate-950">
            <div className="flex h-72 items-end gap-4">
              {trendBars.map(([day, height]) => (
                <div key={day} className="relative flex flex-1 flex-col items-center gap-3">
                  {day === 'Sat' && (
                    <span className="absolute -top-8 rounded-full bg-gold px-3 py-1 text-xs font-extrabold text-navy">
                      Peak
                    </span>
                  )}
                  <div
                    style={{ height: `${height}%` }}
                    className={`w-full rounded-t-2xl ${day === 'Sat' ? 'bg-navy dark:bg-skyblue' : 'bg-blue/30 dark:bg-skyblue/25'}`}
                  />
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{day}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <div className="space-y-8">
          <Card className="p-7 text-center">
            <h2 className="text-2xl font-extrabold text-navy dark:text-slate-100">Sentiment</h2>
            <div className="mx-auto mt-7 flex h-44 w-44 items-center justify-center rounded-full bg-[conic-gradient(#2170E4_0_88%,#E9EDFF_88%_100%)] p-4 dark:bg-[conic-gradient(#3B82F6_0_88%,#1F2937_88%_100%)]">
              <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-white dark:bg-slate-900">
                <span className="text-4xl font-extrabold text-navy dark:text-slate-100">88%</span>
                <span className="text-sm font-bold text-emerald-500">Positive</span>
              </div>
            </div>
            <div className="mt-7 grid grid-cols-3 divide-x divide-slate-200 text-center dark:divide-slate-800">
              <Metric label="Positive" value="88%" />
              <Metric label="Neutral" value="9%" />
              <Metric label="Critical" value="3%" />
            </div>
          </Card>

          <Card className="bg-navy p-7 text-white dark:border-slate-700 dark:bg-slate-800">
            <h2 className="text-2xl font-extrabold">AI Insights</h2>
            <div className="mt-6 space-y-4">
              {aiInsights.map((item) => (
                <p key={item} className="rounded-2xl bg-white/10 p-4 text-sm leading-6 text-white/80">
                  {item}
                </p>
              ))}
            </div>
          </Card>
        </div>
      </section>

      <Card className="mt-8 p-7">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-navy dark:text-slate-100">Recommendations</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {recommendations.map((item) => (
                <div key={item} className="rounded-2xl bg-slate-50 p-5 text-sm leading-6 text-slate-600 dark:bg-slate-950 dark:text-slate-400">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <button className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-royal px-6 text-sm font-extrabold text-white transition hover:bg-navy dark:bg-skyblue dark:text-slate-950 dark:hover:bg-blue">
            Implement All Suggestions
            <ArrowRight size={17} />
          </button>
        </div>
      </Card>
    </BusinessPortalLayout>
  );
}

function Metric({ label, value }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">{label}</p>
      <p className="mt-2 text-xl font-extrabold text-navy dark:text-slate-100">{value}</p>
    </div>
  );
}
