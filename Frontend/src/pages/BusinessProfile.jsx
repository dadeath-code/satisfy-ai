import { AlertTriangle, BadgeCheck, BellRing, Building2, Link2, Save, Share2, ShieldCheck } from 'lucide-react';
import BusinessPortalLayout from '../components/BusinessPortalLayout.jsx';
import Card from '../components/Card.jsx';

const integrations = ['Opera PMS', 'WhatsApp Business', 'Add New Integration'];
const notifications = ['Critical AI Alerts', 'Daily Performance Digest', 'Guest VIP Arrival'];

export default function BusinessProfile() {
  return (
    <BusinessPortalLayout title="LuxeAI Orchestrator">
      <div className="mb-8 flex flex-wrap gap-3">
        {['Network', 'Organization', 'Reports'].map((tab) => (
          <button
            key={tab}
            className={`rounded-full px-5 py-2 text-sm font-extrabold ${
              tab === 'Organization'
                ? 'bg-navy text-white dark:bg-skyblue dark:text-slate-950'
                : 'bg-white text-slate-500 dark:bg-slate-900 dark:text-slate-400'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <Card className="p-7">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-5">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-navy text-white dark:bg-skyblue dark:text-slate-950">
              <Building2 size={36} />
            </div>
            <div>
              <h2 className="text-3xl font-extrabold text-navy dark:text-slate-100">Grand Plaza</h2>
              <p className="mt-2 text-slate-500 dark:text-slate-400">management@grandplaza.luxury</p>
              <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-300">
                <BadgeCheck size={15} />
                Verified Business
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-slate-200 px-5 text-sm font-extrabold text-navy transition hover:border-blue dark:border-slate-700 dark:text-slate-200 dark:hover:border-skyblue">
              <Share2 size={17} />
              Share Profile
            </button>
            <button className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-royal px-5 text-sm font-extrabold text-white transition hover:bg-navy dark:bg-skyblue dark:text-slate-950 dark:hover:bg-blue">
              <Save size={17} />
              Save Changes
            </button>
          </div>
        </div>
      </Card>

      <section className="mt-8 grid gap-8 xl:grid-cols-[1.25fr_0.85fr]">
        <Card className="p-7">
          <h2 className="text-2xl font-extrabold text-navy dark:text-slate-100">Business Information</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <InfoField label="Legal Property Name" value="Grand Plaza Hospitality Group" />
            <InfoField label="Property Type" value="Luxury Urban Hotel" />
            <InfoField label="Primary Location" value="Paris, France" />
            <InfoField label="Property Description" value="Flagship five-star property with 182 rooms, wellness suites, private dining, and executive concierge operations." wide />
          </div>
        </Card>

        <div className="space-y-8">
          <Card className="p-7">
            <h2 className="text-2xl font-extrabold text-navy dark:text-slate-100">Connected Services</h2>
            <div className="mt-5 space-y-4">
              {integrations.map((item) => (
                <div key={item} className="flex items-center justify-between rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
                  <span className="flex items-center gap-3 font-bold text-ink dark:text-slate-100">
                    <Link2 className="text-blue dark:text-skyblue" size={18} />
                    {item}
                  </span>
                  <span className="text-sm font-bold text-blue dark:text-skyblue">{item.includes('Add') ? 'Connect' : 'Active'}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-7">
            <h2 className="text-2xl font-extrabold text-navy dark:text-slate-100">Performance</h2>
            <div className="mt-5 space-y-4">
              <PerformanceRow label="Automation Rate" value="94.2%" />
              <PerformanceRow label="Avg Response Time" value="12s" />
              <PerformanceRow label="Guest Sentiment" value="Exceptional" />
            </div>
            <button className="mt-6 w-full rounded-2xl bg-mist py-3 text-sm font-extrabold text-navy transition hover:bg-periwinkle dark:bg-slate-950 dark:text-skyblue">
              View Full Report
            </button>
          </Card>
        </div>
      </section>

      <section className="mt-8 grid gap-8 xl:grid-cols-[0.95fr_0.75fr]">
        <Card className="p-7">
          <h2 className="text-2xl font-extrabold text-navy dark:text-slate-100">Notifications</h2>
          <div className="mt-5 space-y-4">
            {notifications.map((item, index) => (
              <div key={item} className="flex items-center justify-between rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
                <span className="flex items-center gap-3 font-bold text-ink dark:text-slate-100">
                  <BellRing className="text-blue dark:text-skyblue" size={18} />
                  {item}
                </span>
                <span className={`flex h-7 w-12 items-center rounded-full p-1 ${index < 2 ? 'bg-blue dark:bg-skyblue' : 'bg-slate-300 dark:bg-slate-700'}`}>
                  <span className={`block h-5 w-5 rounded-full bg-white ${index < 2 ? 'translate-x-5 dark:bg-slate-950' : ''}`} />
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="border-red-200 p-7 dark:border-red-950/70">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-300">
            <AlertTriangle size={24} />
          </div>
          <h2 className="text-2xl font-extrabold text-red-600 dark:text-red-300">Danger Zone</h2>
          <p className="mt-3 leading-7 text-slate-600 dark:text-slate-400">
            Deactivate this property and pause AI orchestration across connected services.
          </p>
          <button className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-red-600 px-5 text-sm font-extrabold text-white transition hover:bg-red-700">
            <ShieldCheck size={17} />
            Deactivate Property
          </button>
        </Card>
      </section>
    </BusinessPortalLayout>
  );
}

function InfoField({ label, value, wide = false }) {
  return (
    <div className={`rounded-2xl bg-slate-50 p-5 dark:bg-slate-950 ${wide ? 'md:col-span-2' : ''}`}>
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">{label}</p>
      <p className="mt-2 leading-7 text-ink dark:text-slate-100">{value}</p>
    </div>
  );
}

function PerformanceRow({ label, value }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-slate-500 dark:text-slate-400">{label}</span>
      <span className="font-extrabold text-navy dark:text-slate-100">{value}</span>
    </div>
  );
}
