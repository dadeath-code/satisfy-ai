import { BellRing, CalendarCheck, Heart, MapPin, MessageCircle, Phone, ShieldAlert, Sparkles } from 'lucide-react';
import { useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import { sendIndividualSMS } from '../services/api';

const preferences = [
  ['Booking reminders', CalendarCheck],
  ['Trip itinerary updates', BellRing],
  ['AI destination recommendations', Sparkles],
  ['Saved experience alerts', Heart],
  ['Emergency travel notices', ShieldAlert],
];

const messages = [
  ['SATISFY AI', 'Your spa reservation at Aman Tokyo is confirmed for 6:00 PM.'],
  ['SATISFY AI', 'Would you like us to arrange transport?'],
  ['You', 'Yes, please. A quiet car around 5:30 PM.'],
  ['SATISFY AI', 'Arranged. Your driver will meet you in the lobby at 5:30 PM.'],
];

const individualSmsLinks = [
  { label: 'Home', href: '/' },
  { label: 'Dashboard', href: '/dashboard/individual' },
  { label: 'Concierge', href: '/dashboard/individual#concierge' },
  { label: 'Saved', href: '/dashboard/individual#saved' },
  { label: 'SMS', href: '/individual/sms' },
];

export default function IndividualSMS() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [smsMessage, setSmsMessage] = useState('Hello SATISFY AI, send me my latest itinerary updates.');
  const [isSending, setIsSending] = useState(false);
  const [sendSuccess, setSendSuccess] = useState('');
  const [sendError, setSendError] = useState('');

  const handleSendSMS = async () => {
    const trimmedPhone = phoneNumber.trim();
    const trimmedMessage = smsMessage.trim();

    if (!/^\+[1-9]\d{7,14}$/.test(trimmedPhone)) {
      setSendError('Enter a valid phone number in E.164 format (e.g. +2348012345678).');
      return;
    }

    if (!trimmedMessage) {
      setSendError('Message cannot be empty.');
      return;
    }

    setIsSending(true);
    setSendError('');
    setSendSuccess('');

    try {
      await sendIndividualSMS({ phoneNumber: trimmedPhone, message: trimmedMessage });
      setSendSuccess('SMS sent successfully.');
    } catch {
      setSendError('Something went wrong. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-soft transition-colors duration-300 ease-in-out dark:bg-slate-950">
      <Navbar
        links={individualSmsLinks}
        showAction={false}
        rightSlot={
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80"
            alt="Julian profile"
            className="h-9 w-9 rounded-full border-2 border-navy object-cover dark:border-skyblue"
          />
        }
      />

      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <section className="rounded-[2rem] border border-white bg-white p-7 shadow-card transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-gold/15 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-amber-800 dark:text-gold">
                <MessageCircle size={14} />
                AI travel messaging
              </span>
              <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-navy dark:text-slate-100">SMS Concierge</h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400">
                Stay connected with personalized travel updates, reminders, and AI-powered recommendations.
              </p>
            </div>
            <label className="flex items-center justify-between rounded-[1.5rem] border border-blue/15 bg-mist p-5 dark:border-slate-700 dark:bg-slate-950">
              <span>
                <span className="block text-lg font-extrabold text-navy dark:text-slate-100">Enable SMS Concierge</span>
                <span className="mt-1 block text-sm text-slate-500 dark:text-slate-400">Receive intelligent trip updates on your phone.</span>
              </span>
              <span className="flex h-8 w-14 items-center rounded-full bg-blue p-1 dark:bg-skyblue">
                <span className="block h-6 w-6 translate-x-6 rounded-full bg-white dark:bg-slate-950" />
              </span>
            </label>
          </div>
        </section>

        <section className="mt-8 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-8">
            <section className="rounded-[2rem] border border-white bg-white p-7 shadow-card transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
              <h2 className="text-2xl font-extrabold text-navy dark:text-slate-100">Phone Setup</h2>
              <div className="mt-6 space-y-5">
                <div className="grid gap-4 sm:grid-cols-[0.42fr_1fr]">
                  <Field label="Country Code" as="select">
                    <option>+234 Nigeria</option>
                    <option>+1 United States</option>
                    <option>+44 United Kingdom</option>
                    <option>+81 Japan</option>
                  </Field>
                  <Field
                    label="Phone Number"
                    placeholder="+2348012345678"
                    icon={Phone}
                    value={phoneNumber}
                    onChange={(event) => setPhoneNumber(event.target.value)}
                  />
                </div>
                <label className="block">
                  <span className="text-sm font-extrabold uppercase tracking-[0.12em] text-navy dark:text-slate-300">Message</span>
                  <textarea
                    value={smsMessage}
                    onChange={(event) => setSmsMessage(event.target.value)}
                    className="mt-2 min-h-32 w-full resize-none rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4 text-ink outline-none placeholder:text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
                    placeholder="Type your SMS message"
                  />
                </label>
                <button
                  onClick={handleSendSMS}
                  disabled={isSending}
                  className="min-h-14 rounded-2xl bg-royal px-6 py-4 text-sm font-extrabold text-white transition hover:bg-navy disabled:cursor-not-allowed disabled:opacity-70 dark:bg-skyblue dark:text-slate-950 dark:hover:bg-blue"
                >
                  {isSending ? 'Sending...' : 'Send SMS'}
                </button>
                {sendSuccess && <p className="text-sm font-semibold text-emerald-500">{sendSuccess}</p>}
                {sendError && <p className="text-sm font-semibold text-red-500">{sendError}</p>}
              </div>
            </section>

            <section className="rounded-[2rem] border border-white bg-white p-7 shadow-card transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
              <h2 className="text-2xl font-extrabold text-navy dark:text-slate-100">Message Preferences</h2>
              <div className="mt-6 space-y-4">
                {preferences.map(([label, Icon], index) => (
                  <div key={label} className="flex items-center justify-between rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
                    <span className="flex items-center gap-3 font-bold text-ink dark:text-slate-100">
                      <Icon className="text-blue dark:text-skyblue" size={19} />
                      {label}
                    </span>
                    <span className={`flex h-7 w-12 items-center rounded-full p-1 ${index < 4 ? 'bg-blue dark:bg-skyblue' : 'bg-slate-300 dark:bg-slate-700'}`}>
                      <span className={`block h-5 w-5 rounded-full bg-white ${index < 4 ? 'translate-x-5 dark:bg-slate-950' : ''}`} />
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section className="rounded-[2rem] border border-white bg-white p-7 shadow-card transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-extrabold text-navy dark:text-slate-100">SMS Preview</h2>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">A live sample of concierge messages.</p>
              </div>
              <div className="rounded-2xl bg-blue/10 p-3 text-blue dark:bg-skyblue/10 dark:text-skyblue">
                <MapPin size={23} />
              </div>
            </div>

            <div className="mx-auto mt-7 max-w-sm rounded-[2rem] border border-slate-200 bg-slate-950 p-4 shadow-soft dark:border-slate-700 dark:shadow-none">
              <div className="mb-4 text-center text-xs font-bold uppercase tracking-[0.18em] text-slate-400">SATISFY AI</div>
              <div className="space-y-3">
                {messages.map(([sender, message]) => (
                  <div key={message} className={`flex ${sender === 'You' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-6 ${sender === 'You' ? 'bg-blue text-white' : 'bg-white text-ink'}`}>
                      {message}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button className="mt-8 min-h-14 w-full rounded-2xl bg-navy px-6 text-base font-extrabold text-white transition hover:bg-royal dark:bg-skyblue dark:text-slate-950 dark:hover:bg-blue">
              Save SMS Preferences
            </button>
          </section>
        </section>
      </main>
    </div>
  );
}

function Field({ label, placeholder, icon: Icon, as, children, value, onChange }) {
  const inputClass = 'mt-2 flex min-h-14 w-full items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 text-ink outline-none transition-colors placeholder:text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100';

  return (
    <label className="block">
      <span className="text-sm font-extrabold uppercase tracking-[0.12em] text-navy dark:text-slate-300">{label}</span>
      {as === 'select' ? (
        <select className={inputClass}>{children}</select>
      ) : (
        <span className={inputClass}>
          <input
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full bg-transparent outline-none"
          />
          {Icon && <Icon size={19} className="text-slate-400" />}
        </span>
      )}
    </label>
  );
}
