import { Clock, MessageSquareText, Save, Send, UsersRound } from 'lucide-react';
import { useMemo, useState } from 'react';
import BusinessPortalLayout from '../components/BusinessPortalLayout.jsx';
import Card from '../components/Card.jsx';
import { sendBulkSMS } from '../services/api';

const audiences = ['All guests', 'VIP guests', 'Upcoming arrivals', 'Recent checkouts', 'Custom segment'];
const chips = ['{guest_name}', '{booking_date}', '{room_type}', '{property_name}'];

export default function BusinessBulkSMS() {
  const [phoneNumbersInput, setPhoneNumbersInput] = useState('');
  const [message, setMessage] = useState('Hello {guest_name}, your stay at {property_name} is coming up on {booking_date}. Reply for concierge support.');
  const [sendError, setSendError] = useState('');
  const [sendSuccess, setSendSuccess] = useState('');
  const [isSending, setIsSending] = useState(false);

  const characterCount = message.length;
  const phoneNumbers = useMemo(
    () => phoneNumbersInput.split(',').map((item) => item.trim()).filter(Boolean),
    [phoneNumbersInput],
  );
  const recipientCount = phoneNumbers.length;

  const preview = useMemo(() => (
    message
      .replace('{guest_name}', 'Amara')
      .replace('{booking_date}', 'Friday')
      .replace('{room_type}', 'Ocean Suite')
      .replace('{property_name}', 'Grand Plaza')
  ), [message]);

  const handleSendCampaign = async () => {
    if (!message.trim()) {
      setSendError('Message cannot be empty.');
      return;
    }

    if (recipientCount === 0) {
      setSendError('Add at least one recipient phone number.');
      return;
    }

    const invalidNumber = phoneNumbers.find((phoneNumber) => !/^\+[1-9]\d{7,14}$/.test(phoneNumber));
    if (invalidNumber) {
      setSendError(`Invalid phone number: ${invalidNumber}`);
      return;
    }

    setSendError('');
    setSendSuccess('');
    setIsSending(true);

    try {
      const response = await sendBulkSMS({
        phoneNumbers,
        message: message.trim(),
      });

      setSendSuccess(response.message || `Bulk SMS sent to ${recipientCount} recipients.`);
    } catch {
      setSendError('Something went wrong. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <BusinessPortalLayout
      title="Bulk SMS"
      subtitle="Send personalized guest updates, promotions, and operational notices at scale."
    >
      <section className="grid gap-8 xl:grid-cols-[1.25fr_0.8fr]">
        <Card className="p-7">
          <div className="mb-7 flex items-center gap-3">
            <div className="rounded-2xl bg-blue/10 p-3 text-blue dark:bg-skyblue/10 dark:text-skyblue">
              <MessageSquareText size={24} />
            </div>
            <h2 className="text-2xl font-extrabold text-navy dark:text-slate-100">Campaign Setup</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Campaign Name" placeholder="Weekend arrival update" />
            <label className="block">
              <span className="text-sm font-extrabold uppercase tracking-[0.12em] text-navy dark:text-slate-300">Audience</span>
              <select className="mt-2 min-h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-ink outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100">
                {audiences.map((audience) => (
                  <option key={audience}>{audience}</option>
                ))}
              </select>
            </label>
          </div>

          <label className="mt-6 block">
            <span className="text-sm font-extrabold uppercase tracking-[0.12em] text-navy dark:text-slate-300">Recipients</span>
            <textarea
              value={phoneNumbersInput}
              onChange={(event) => setPhoneNumbersInput(event.target.value)}
              placeholder="+2348012345678, +2348098765432"
              className="mt-2 min-h-28 w-full resize-none rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5 text-ink outline-none placeholder:text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
            />
            <span className="mt-2 block text-sm font-bold text-slate-500 dark:text-slate-400">{recipientCount} recipients</span>
          </label>

          <label className="mt-6 block">
            <span className="text-sm font-extrabold uppercase tracking-[0.12em] text-navy dark:text-slate-300">Message</span>
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className="mt-2 min-h-48 w-full resize-none rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5 text-ink outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
            />
            <span className="mt-2 block text-right text-sm font-bold text-slate-500 dark:text-slate-400">{characterCount} characters</span>
          </label>

          <div className="mt-5">
            <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.12em] text-navy dark:text-slate-300">Personalization</p>
            <div className="flex flex-wrap gap-3">
              {chips.map((chip) => (
                <button
                  key={chip}
                  onClick={() => setMessage((current) => `${current} ${chip}`.trim())}
                  className="rounded-full border border-blue/15 bg-blue/5 px-4 py-2 text-sm font-bold text-blue transition hover:border-blue dark:border-slate-700 dark:bg-slate-950 dark:text-skyblue"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        </Card>

        <div className="space-y-8">
          <Card className="p-7">
            <div className="mb-6 flex items-center gap-3">
              <Clock className="text-blue dark:text-skyblue" size={23} />
              <h2 className="text-2xl font-extrabold text-navy dark:text-slate-100">Schedule</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <button className="rounded-2xl bg-navy px-4 py-4 text-sm font-extrabold text-white dark:bg-skyblue dark:text-slate-950">Send now</button>
              <button className="rounded-2xl border border-slate-200 px-4 py-4 text-sm font-extrabold text-navy dark:border-slate-700 dark:text-slate-200">Schedule later</button>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field label="Date" placeholder="Select date" />
              <Field label="Time" placeholder="Select time" />
            </div>
          </Card>

          <Card className="p-7">
            <h2 className="text-2xl font-extrabold text-navy dark:text-slate-100">Delivery Summary</h2>
            <div className="mt-6 space-y-4">
              <SummaryRow label="Estimated recipients" value={String(recipientCount)} />
              <SummaryRow label="Estimated cost" value="₦18,720" />
              <SummaryRow label="Delivery rate" value="98.7%" />
            </div>
          </Card>
        </div>
      </section>

      <section className="mt-8 grid gap-8 xl:grid-cols-[0.85fr_1fr]">
        <Card className="p-7">
          <h2 className="text-2xl font-extrabold text-navy dark:text-slate-100">SMS Preview</h2>
          <div className="mx-auto mt-6 max-w-sm rounded-[2rem] border border-slate-200 bg-slate-950 p-4 dark:border-slate-700">
            <div className="mb-4 text-center text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Grand Plaza</div>
            <div className="rounded-2xl bg-white px-4 py-3 text-sm leading-6 text-ink">{preview}</div>
          </div>
        </Card>

        <Card className="p-7">
          <div className="flex h-full flex-col justify-between gap-8">
            <div>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/15 text-gold">
                <UsersRound size={24} />
              </div>
              <h2 className="text-2xl font-extrabold text-navy dark:text-slate-100">Ready to send?</h2>
              <p className="mt-3 max-w-xl leading-7 text-slate-600 dark:text-slate-400">
                Review personalization fields, schedule timing, and estimated cost before launching this guest communication.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <button className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-slate-200 px-6 text-sm font-extrabold text-navy transition hover:border-blue dark:border-slate-700 dark:text-slate-200 dark:hover:border-skyblue">
                <Save size={18} />
                Save Draft
              </button>
              <button
                onClick={handleSendCampaign}
                disabled={isSending}
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-royal px-6 text-sm font-extrabold text-white transition hover:bg-navy disabled:cursor-not-allowed disabled:opacity-70 dark:bg-skyblue dark:text-slate-950 dark:hover:bg-blue"
              >
                <Send size={18} />
                {isSending ? 'Sending...' : 'Send Campaign'}
              </button>
            </div>
            {sendSuccess && <p className="text-sm font-semibold text-emerald-500">{sendSuccess}</p>}
            {sendError && <p className="text-sm font-semibold text-red-500">{sendError}</p>}
          </div>
        </Card>
      </section>
    </BusinessPortalLayout>
  );
}

function Field({ label, placeholder }) {
  return (
    <label className="block">
      <span className="text-sm font-extrabold uppercase tracking-[0.12em] text-navy dark:text-slate-300">{label}</span>
      <input
        placeholder={placeholder}
        className="mt-2 min-h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-ink outline-none placeholder:text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
      />
    </label>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
      <span className="text-slate-500 dark:text-slate-400">{label}</span>
      <span className="font-extrabold text-navy dark:text-slate-100">{value}</span>
    </div>
  );
}
