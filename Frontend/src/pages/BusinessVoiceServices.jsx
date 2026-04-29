import { Headphones, Mic2, PhoneCall, Radio, SlidersHorizontal, Volume2, Waves, Zap } from 'lucide-react';
import BusinessPortalLayout from '../components/BusinessPortalLayout.jsx';
import Card from '../components/Card.jsx';

const activityRows = [
  ['Julianna Duarte', 'Spa Booking', '2m 45s', 'Positive'],
  ['Markus Aurelius', 'Check-out Info', '1m 12s', 'Neutral'],
  ['Sarah Lund', 'AC Complaint', '5m 30s', 'Frustrated'],
];

const flowSteps = ['Greeting', 'Booking', 'Inquiries', 'Complaints', 'AI Response'];

export default function BusinessVoiceServices() {
  return (
    <BusinessPortalLayout title="Voice Services">
      <section className="grid gap-8 xl:grid-cols-[1.45fr_0.8fr]">
        <Card className="overflow-hidden p-7">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-blue/10 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-blue dark:bg-skyblue/10 dark:text-skyblue">
                <Mic2 size={14} />
                AI CONCIERGE
              </span>
              <h2 className="mt-6 text-4xl font-extrabold text-navy dark:text-slate-100">Neural Voice Intelligence</h2>
              <p className="mt-5 max-w-2xl leading-8 text-slate-600 dark:text-slate-400">
                An AI voice orchestrator handling guest inquiries, booking updates, property requests, and urgent handoffs with brand-aware precision.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <button className="min-h-12 rounded-2xl bg-royal px-6 text-sm font-extrabold text-white transition hover:bg-navy dark:bg-skyblue dark:text-slate-950 dark:hover:bg-blue">
                  Configure Brand Voice
                </button>
                <button className="min-h-12 rounded-2xl border border-slate-200 px-6 text-sm font-extrabold text-navy transition hover:border-blue dark:border-slate-700 dark:text-slate-200 dark:hover:border-skyblue">
                  Listen to Samples
                </button>
              </div>
            </div>
            <div className="rounded-[2rem] bg-gradient-to-br from-mist to-white p-7 dark:from-slate-950 dark:to-slate-900">
              <div className="flex h-56 items-center justify-center gap-2">
                {[44, 74, 108, 86, 132, 92, 62, 116, 78].map((height, index) => (
                  <span
                    key={index}
                    style={{ height }}
                    className="w-4 rounded-full bg-blue/40 dark:bg-skyblue/45"
                  />
                ))}
              </div>
              <div className="mt-5 flex items-center justify-center gap-3 text-sm font-bold text-blue dark:text-skyblue">
                <Waves size={20} />
                Live neural waveform
              </div>
            </div>
          </div>
        </Card>

        <Card className="bg-navy p-7 text-white dark:border-slate-700 dark:bg-slate-800">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-extrabold">Service Active</h2>
            <span className="flex h-8 w-14 items-center rounded-full bg-emerald-400 p-1">
              <span className="block h-6 w-6 translate-x-6 rounded-full bg-white" />
            </span>
          </div>
          <div className="mt-8 space-y-5">
            <VoiceMetric label="Uptime" value="99.98%" icon={Radio} />
            <VoiceMetric label="Avg Response" value="1.2s" icon={Zap} />
            <VoiceMetric label="Handoffs" value="3 / 24h" icon={Headphones} />
          </div>
        </Card>
      </section>

      <Card className="mt-8 p-7">
        <h2 className="text-2xl font-extrabold text-navy dark:text-slate-100">Live Call Flow Logic</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-5">
          {flowSteps.map((step, index) => (
            <div key={step} className="relative rounded-2xl bg-slate-50 p-5 text-center dark:bg-slate-950">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue/10 text-blue dark:bg-skyblue/10 dark:text-skyblue">
                {index === 0 ? <PhoneCall size={22} /> : index === 4 ? <Volume2 size={22} /> : <SlidersHorizontal size={22} />}
              </div>
              <p className="font-extrabold text-navy dark:text-slate-100">{step}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card className="mt-8 overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-200 p-7 dark:border-slate-800">
          <h2 className="text-2xl font-extrabold text-navy dark:text-slate-100">Recent Voice Activity</h2>
          <a href="/business/voice-services" className="text-sm font-extrabold text-blue dark:text-skyblue">View All Logs</a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-[0.14em] text-slate-500 dark:bg-slate-950 dark:text-slate-400">
              <tr>
                <th className="px-7 py-4">Guest</th>
                <th className="px-7 py-4">Intent</th>
                <th className="px-7 py-4">Duration</th>
                <th className="px-7 py-4">Sentiment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {activityRows.map(([guest, intent, duration, sentiment]) => (
                <tr key={guest}>
                  <td className="px-7 py-5 font-bold text-ink dark:text-slate-100">{guest}</td>
                  <td className="px-7 py-5 text-slate-600 dark:text-slate-400">{intent}</td>
                  <td className="px-7 py-5 text-slate-600 dark:text-slate-400">{duration}</td>
                  <td className="px-7 py-5">
                    <span className="rounded-full bg-blue/10 px-3 py-1 text-xs font-extrabold text-blue dark:bg-skyblue/10 dark:text-skyblue">
                      {sentiment}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </BusinessPortalLayout>
  );
}

function VoiceMetric({ label, value, icon: Icon }) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-white/10 p-4">
      <span className="flex items-center gap-3 text-white/80">
        <Icon size={19} />
        {label}
      </span>
      <span className="font-extrabold">{value}</span>
    </div>
  );
}
