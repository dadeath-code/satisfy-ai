import { CheckCircle2, CreditCard, HelpCircle, Sparkles } from 'lucide-react';
import BusinessPortalLayout from '../components/BusinessPortalLayout.jsx';
import Card from '../components/Card.jsx';

const plans = [
  {
    name: 'Starter',
    price: '₦15,000',
    period: '/ month',
    button: 'Choose Starter',
    features: ['1,000 SMS credits', 'Basic guest alerts', 'Manual campaigns', 'Delivery reports'],
  },
  {
    name: 'Growth',
    price: '₦45,000',
    period: '/ month',
    button: 'Choose Growth',
    badge: 'Most Popular',
    featured: true,
    features: ['5,000 SMS credits', 'Bulk SMS campaigns', 'AI personalization', 'Scheduled campaigns', 'Guest segmentation'],
  },
  {
    name: 'Enterprise',
    price: 'Custom pricing',
    period: '',
    button: 'Contact Sales',
    features: ['Unlimited SMS scaling', 'Dedicated SMS route', 'API access', 'Priority delivery', 'Advanced analytics'],
  },
];

const faq = [
  'Can I buy extra SMS credits?',
  'Can guests reply to SMS messages?',
  'Do SMS campaigns support personalization?',
  'Can I schedule campaigns?',
];

export default function BusinessSMSPricing() {
  return (
    <BusinessPortalLayout
      title="SMS Pricing"
      subtitle="Choose the messaging plan that fits your guest communication needs."
    >
      <section className="grid gap-7 xl:grid-cols-3">
        {plans.map((plan) => (
          <PlanCard key={plan.name} plan={plan} />
        ))}
      </section>

      <section className="mt-8 grid gap-8 xl:grid-cols-[0.9fr_1.2fr]">
        <Card className="p-7">
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue/10 text-blue dark:bg-skyblue/10 dark:text-skyblue">
            <CreditCard size={24} />
          </div>
          <h2 className="text-2xl font-extrabold text-navy dark:text-slate-100">Usage</h2>
          <div className="mt-6 space-y-4">
            <UsageRow label="SMS Credits Used" value="3,215" />
            <UsageRow label="Remaining Credits" value="1,785" />
            <UsageRow label="Current Plan" value="Growth" />
            <UsageRow label="Next Billing Date" value="May 29, 2026" />
          </div>
        </Card>

        <Card className="p-7">
          <h2 className="text-2xl font-extrabold text-navy dark:text-slate-100">FAQ</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {faq.map((question) => (
              <div key={question} className="rounded-2xl bg-slate-50 p-5 dark:bg-slate-950">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gold/15 text-gold">
                  <HelpCircle size={20} />
                </div>
                <h3 className="font-extrabold text-navy dark:text-slate-100">{question}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                  Yes. SATISFY SMS supports flexible messaging controls for modern hospitality teams.
                </p>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </BusinessPortalLayout>
  );
}

function PlanCard({ plan }) {
  return (
    <Card className={`relative p-7 ${plan.featured ? 'border-blue/40 dark:border-skyblue/50' : ''}`}>
      {plan.badge && (
        <span className="absolute right-6 top-6 inline-flex items-center gap-2 rounded-full bg-gold px-3 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-navy">
          <Sparkles size={13} />
          {plan.badge}
        </span>
      )}
      <h2 className="text-2xl font-extrabold text-navy dark:text-slate-100">{plan.name}</h2>
      <div className="mt-7">
        <span className="text-4xl font-extrabold text-navy dark:text-slate-100">{plan.price}</span>
        <span className="ml-2 text-slate-500 dark:text-slate-400">{plan.period}</span>
      </div>
      <ul className="mt-8 space-y-4">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-center gap-3 text-sm font-semibold text-slate-600 dark:text-slate-300">
            <CheckCircle2 className="text-blue dark:text-skyblue" size={19} />
            {feature}
          </li>
        ))}
      </ul>
      <button className={`mt-9 min-h-14 w-full rounded-2xl px-5 py-4 text-sm font-extrabold transition ${
        plan.featured
          ? 'bg-royal text-white hover:bg-navy dark:bg-skyblue dark:text-slate-950 dark:hover:bg-blue'
          : 'border border-slate-200 text-navy hover:border-blue dark:border-slate-700 dark:text-slate-200 dark:hover:border-skyblue'
      }`}>
        {plan.button}
      </button>
    </Card>
  );
}

function UsageRow({ label, value }) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
      <span className="text-slate-500 dark:text-slate-400">{label}</span>
      <span className="font-extrabold text-navy dark:text-slate-100">{value}</span>
    </div>
  );
}
