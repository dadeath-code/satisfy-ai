import {
  Bot,
  CalendarDays,
  Heart,
  MapPin,
  MessageCircle,
  MessageSquareText,
  Navigation,
  Search,
  Send,
  Sparkles,
  Star,
  WandSparkles,
} from 'lucide-react';
import { useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import { Link } from 'react-router-dom';
import {
  sendConciergeMessage,
  generateTravelPlan,
  sendIndividualSMS,
} from '../services/api';

const dashboardLinks = [
  { label: 'Home', href: '/' },
  { label: 'Explore', href: '#recommendations' },
  { label: 'Travel Planner', href: '#planner' },
  { label: 'Concierge', href: '#concierge' },
  { label: 'Saved', href: '#saved' },
];

const quickActions = [
  {
    title: 'AI Concierge',
    subtitle: '24/7 Digital Assistant',
    icon: Bot,
  },
  {
    title: 'Plan a Trip',
    subtitle: 'Custom itineraries',
    icon: CalendarDays,
  },
  {
    title: 'Explore Nearby',
    subtitle: 'Local gems around you',
    icon: Navigation,
  },
  {
    title: 'View Saved',
    subtitle: '12 items saved',
    icon: Heart,
  },
  {
    title: 'SMS Concierge',
    subtitle: 'Travel SMS updates',
    icon: MessageSquareText,
    to: '/individual/sms',
  },
];

const recommendations = [
  {
    title: 'Aman Tokyo',
    location: 'Otemachi, Tokyo',
    category: 'Hotel & Spa',
    price: '$1,200 / night',
    rating: '4.9',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'The Alchemist',
    location: 'Copenhagen, Denmark',
    category: 'Gastronomy',
    price: '$450 / person',
    rating: '4.8',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Mandapa Reserve',
    location: 'Ubud, Bali',
    category: 'Sanctuary',
    price: '$950 / night',
    rating: '5.0',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=900&q=85',
  },
];

const savedExperiences = [
  {
    title: 'The Louvre Night Tour',
    location: 'Paris, France',
    image: 'https://images.unsplash.com/photo-1565099824688-e93eb20fe622?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: 'Tuscan Wine Estate',
    location: 'Chianti, Italy',
    image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: 'Belmond Orient Express',
    location: 'Europe Transit',
    image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: '7132 Thermal Baths',
    location: 'Vals, Switzerland',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=700&q=85',
  },
];

const suggestionPills = [
  'Find a chill place in Lagos',
  'Best sushi in Tokyo near Ginza',
  'Hidden hiking trails in Madeira',
];

export default function IndividualDashboard() {
  const [conciergeInput, setConciergeInput] = useState('');
  const [conciergeMessages, setConciergeMessages] = useState([]);
  const [conciergeLoading, setConciergeLoading] = useState(false);
  const [conciergeError, setConciergeError] = useState('');

  const [destination, setDestination] = useState('Lagos');
  const [days, setDays] = useState('3');
  const [budget, setBudget] = useState('$$');
  const [interests, setInterests] = useState('food, culture');
  const [travelPlan, setTravelPlan] = useState('');
  const [travelLoading, setTravelLoading] = useState(false);
  const [travelError, setTravelError] = useState('');

  const [itineraryPhone, setItineraryPhone] = useState('');
  const [itinerarySmsLoading, setItinerarySmsLoading] = useState(false);
  const [itinerarySmsSuccess, setItinerarySmsSuccess] = useState('');
  const [itinerarySmsError, setItinerarySmsError] = useState('');

  const handleConciergeSubmit = async (event) => {
    event.preventDefault();

    const trimmedMessage = conciergeInput.trim();
    if (!trimmedMessage || conciergeLoading) {
      return;
    }

    setConciergeError('');
    setConciergeMessages((current) => [...current, { sender: 'You', text: trimmedMessage }]);
    setConciergeInput('');
    setConciergeLoading(true);

    try {
      const response = await sendConciergeMessage({
        message: trimmedMessage,
        location: 'Lagos',
        preferences: [],
      });

      setConciergeMessages((current) => [
        ...current,
        { sender: 'SATISFY AI', text: response.reply || 'No reply available yet.' },
      ]);
    } catch {
      setConciergeError('Something went wrong. Please try again.');
    } finally {
      setConciergeLoading(false);
    }
  };

  const handleTravelPlanSubmit = async (event) => {
    event.preventDefault();

    if (!destination.trim() || !days || travelLoading) {
      setTravelError('Please provide destination and duration.');
      return;
    }

    setTravelLoading(true);
    setTravelError('');
    setTravelPlan('');
    setItinerarySmsSuccess('');
    setItinerarySmsError('');

    try {
      const response = await generateTravelPlan({
        destination: destination.trim(),
        days: Number(days),
        budget,
        interests: interests
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean),
      });

      setTravelPlan(response.plan || 'No itinerary generated. Please try again.');
    } catch {
      setTravelError('Something went wrong. Please try again.');
    } finally {
      setTravelLoading(false);
    }
  };

  const handleSendItinerarySMS = async () => {
    if (!travelPlan.trim()) {
      setItinerarySmsError('Generate an itinerary first.');
      return;
    }

    const phone = itineraryPhone.trim();
    if (!/^\+[1-9]\d{7,14}$/.test(phone)) {
      setItinerarySmsError('Enter a valid phone number in E.164 format (e.g. +2348012345678).');
      return;
    }

    setItinerarySmsLoading(true);
    setItinerarySmsError('');
    setItinerarySmsSuccess('');

    try {
      await sendIndividualSMS({
        phoneNumber: phone,
        message: `Your SATISFY itinerary for ${destination}:\n\n${travelPlan}`,
      });
      setItinerarySmsSuccess('Itinerary sent successfully.');
    } catch {
      setItinerarySmsError('Something went wrong. Please try again.');
    } finally {
      setItinerarySmsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-soft transition-colors duration-300 ease-in-out dark:bg-slate-950">
      <Navbar
        links={dashboardLinks}
        showAction={false}
        rightSlot={
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80"
            alt="Julian profile"
            className="h-9 w-9 rounded-full border-2 border-navy object-cover dark:border-skyblue"
          />
        }
      />

      <main>
        <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:py-10">
          <div
            className="relative overflow-hidden rounded-[2rem] bg-cover bg-center px-5 py-20 shadow-card dark:border dark:border-slate-800 dark:shadow-none sm:px-10 lg:py-28"
            style={{
              backgroundImage:
                'url(https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=85)',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-navy/82 via-royal/58 to-blue/36 dark:from-slate-950/88 dark:via-royal/68 dark:to-blue/38" />
            <div className="relative z-10 mx-auto max-w-4xl text-center text-white">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/12 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white/85 backdrop-blur">
                <Sparkles size={14} className="text-gold" />
                AI travel intelligence
              </span>
              <h1 className="mt-7 text-4xl font-extrabold tracking-tight sm:text-6xl">
                Welcome back, Julian
              </h1>
              <p className="mt-4 text-2xl font-semibold text-white/85 sm:text-3xl">
                Where shall we take you next?
              </p>
              <form onSubmit={(event) => event.preventDefault()} className="mx-auto mt-9 flex max-w-3xl flex-col gap-3 rounded-[1.5rem] border border-white/30 bg-white/92 p-2 shadow-soft backdrop-blur dark:border-slate-700 dark:bg-slate-900/90 dark:shadow-none sm:flex-row">
                <label className="flex min-h-14 flex-1 items-center gap-3 px-4 text-slate-500 dark:text-slate-400">
                  <Search size={22} />
                  <input
                    type="search"
                    placeholder="Search destinations, villas, or experiences..."
                    className="w-full bg-transparent text-base text-ink outline-none placeholder:text-slate-500 dark:text-slate-100 dark:placeholder:text-slate-500"
                  />
                </label>
                <button type="submit" className="min-h-14 rounded-[1.2rem] bg-navy px-8 text-sm font-extrabold text-white transition hover:bg-royal dark:bg-skyblue dark:text-slate-950 dark:hover:bg-blue">
                  Search
                </button>
              </form>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-8 sm:px-8">
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
            {quickActions.map((item) => (
              <QuickActionCard key={item.title} item={item} />
            ))}
          </div>
        </section>

        <section id="concierge" className="mx-auto grid max-w-7xl gap-7 px-5 py-8 sm:px-8 lg:grid-cols-[1.45fr_0.9fr]">
          <article className="rounded-[2rem] border border-white bg-white p-6 shadow-card transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none sm:p-8">
            <div className="flex items-start gap-4">
              <div className="rounded-2xl bg-blue/10 p-3 text-blue dark:bg-skyblue/10 dark:text-skyblue">
                <Bot size={26} />
              </div>
              <div>
                <h2 className="text-3xl font-extrabold text-navy dark:text-slate-100">ORK AI Concierge</h2>
                <p className="mt-3 max-w-2xl leading-7 text-slate-600 dark:text-slate-400">
                  How can I assist your travels today? Ask me about dining, transport, or local secrets.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              {suggestionPills.map((pill) => (
                <button
                  key={pill}
                  type="button"
                  onClick={() => setConciergeInput(pill)}
                  className="rounded-full border border-blue/15 bg-mist px-4 py-2 text-sm font-semibold text-navy transition hover:border-blue/40 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:border-skyblue"
                >
                  {pill}
                </button>
              ))}
            </div>

            <div className="mt-7 flex min-h-80 items-center justify-center rounded-[1.5rem] border border-dashed border-blue/20 bg-gradient-to-br from-mist to-white text-center transition-colors duration-300 dark:border-slate-700 dark:from-slate-950 dark:to-slate-900">
              <div className="max-h-72 w-full max-w-xl overflow-y-auto px-6 py-5 text-left">
                {conciergeMessages.length === 0 ? (
                  <div className="max-w-xs text-center mx-auto">
                    <MessageCircle className="mx-auto text-blue dark:text-skyblue" size={42} />
                    <p className="mt-4 text-sm leading-6 text-slate-500 dark:text-slate-400">
                      Your concierge thread will appear here once you start a request.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {conciergeMessages.map((item, index) => (
                      <div key={`${item.sender}-${index}`} className={`flex ${item.sender === 'You' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${item.sender === 'You' ? 'bg-blue text-white' : 'bg-white text-ink dark:bg-slate-800 dark:text-slate-100'}`}>
                          {item.text}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {conciergeError && <p className="mt-4 text-sm font-semibold text-red-500">{conciergeError}</p>}

            <form onSubmit={handleConciergeSubmit} className="mt-6 flex items-center gap-3 rounded-[1.35rem] border border-slate-200 bg-mist p-2 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-950">
              <input
                value={conciergeInput}
                onChange={(event) => setConciergeInput(event.target.value)}
                placeholder="Type your request here..."
                className="min-h-12 flex-1 bg-transparent px-4 text-ink outline-none placeholder:text-slate-500 dark:text-slate-100"
              />
              <button disabled={conciergeLoading} type="submit" className="flex h-12 min-w-12 items-center justify-center rounded-2xl bg-royal px-4 text-white transition hover:bg-navy disabled:cursor-not-allowed disabled:opacity-70 dark:bg-skyblue dark:text-slate-950 dark:hover:bg-blue">
                {conciergeLoading ? '...' : <Send size={19} />}
              </button>
            </form>
          </article>

          <article id="planner" className="relative overflow-hidden rounded-[2rem] border border-navy/20 bg-gradient-to-br from-navy via-royal to-blue p-7 text-white shadow-card dark:border-slate-700 dark:from-slate-900 dark:via-slate-800 dark:to-royal dark:shadow-none sm:p-8">
            <div className="absolute -right-10 top-24 hidden h-20 w-20 items-center justify-center rounded-full bg-gold text-navy shadow-soft lg:flex">
              <MessageCircle size={30} />
            </div>
            <div className="rounded-2xl bg-white/12 p-3 text-gold w-fit">
              <WandSparkles size={28} />
            </div>
            <h2 className="mt-8 text-3xl font-extrabold">Generate Itinerary</h2>
            <p className="mt-4 leading-7 text-white/75">
              AI-crafted schedules based on your preferences.
            </p>

            <form onSubmit={handleTravelPlanSubmit} className="mt-10 space-y-7">
              <label className="block">
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-white/70">Destination</p>
                <input
                  value={destination}
                  onChange={(event) => setDestination(event.target.value)}
                  placeholder="Enter destination"
                  className="w-full rounded-2xl border border-white/20 bg-white/12 px-5 py-4 text-left text-lg font-semibold text-white outline-none placeholder:text-white/65"
                />
              </label>
              <div>
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-white/70">Duration</p>
                <input
                  type="number"
                  min="1"
                  value={days}
                  onChange={(event) => setDays(event.target.value)}
                  className="w-full rounded-2xl border border-white/20 bg-white/12 px-5 py-4 text-left text-lg font-extrabold outline-none"
                />
              </div>
              <div>
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-white/70">Budget</p>
                <div className="grid grid-cols-3 gap-3">
                  {['$', '$$', '$$$'].map((budgetValue) => (
                    <button
                      key={budgetValue}
                      type="button"
                      onClick={() => setBudget(budgetValue)}
                      className={`rounded-2xl border px-4 py-4 text-lg font-extrabold transition ${
                        budget === budgetValue
                          ? 'border-white bg-white text-navy'
                          : 'border-white/20 bg-white/10 text-white hover:bg-white/15'
                      }`}
                    >
                      {budgetValue}
                    </button>
                  ))}
                </div>
              </div>
              <label className="block">
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-white/70">Interests</p>
                <input
                  value={interests}
                  onChange={(event) => setInterests(event.target.value)}
                  placeholder="food, nightlife, beaches"
                  className="w-full rounded-2xl border border-white/20 bg-white/12 px-5 py-4 text-left text-base font-semibold text-white outline-none placeholder:text-white/65"
                />
              </label>

              <button disabled={travelLoading} className="mt-10 min-h-14 w-full rounded-2xl bg-white px-6 text-base font-extrabold text-navy transition hover:bg-periwinkle disabled:cursor-not-allowed disabled:opacity-70">
                {travelLoading ? 'Creating...' : 'Create Magic'}
              </button>
            </form>

            {travelError && <p className="mt-5 text-sm font-semibold text-red-200">{travelError}</p>}

            {travelPlan && (
              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-white/25 bg-white/12 p-4 text-sm leading-6 text-white whitespace-pre-wrap">
                  {travelPlan}
                </div>
                <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                  <input
                    value={itineraryPhone}
                    onChange={(event) => setItineraryPhone(event.target.value)}
                    placeholder="Phone number for SMS (+234...)"
                    className="min-h-12 rounded-2xl border border-white/20 bg-white/12 px-4 text-white outline-none placeholder:text-white/65"
                  />
                  <button
                    type="button"
                    onClick={handleSendItinerarySMS}
                    disabled={itinerarySmsLoading}
                    className="rounded-2xl bg-gold px-5 py-3 text-sm font-extrabold text-navy transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {itinerarySmsLoading ? 'Sending...' : 'Send via SMS'}
                  </button>
                </div>
                {itinerarySmsSuccess && <p className="text-sm font-semibold text-emerald-200">{itinerarySmsSuccess}</p>}
                {itinerarySmsError && <p className="text-sm font-semibold text-red-200">{itinerarySmsError}</p>}
              </div>
            )}
          </article>
        </section>

        <section id="recommendations" className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-4xl font-extrabold text-navy dark:text-slate-100">AI Recommended for You</h2>
              <p className="mt-3 max-w-2xl leading-7 text-slate-600 dark:text-slate-400">
                Curated based on your previous luxury stays and dining preferences.
              </p>
            </div>
            <a href="#recommendations" className="font-extrabold text-blue dark:text-skyblue">
              View All
            </a>
          </div>
          <div className="grid gap-7 lg:grid-cols-3">
            {recommendations.map((item) => (
              <RecommendationCard key={item.title} item={item} />
            ))}
          </div>
        </section>

        <section id="saved" className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
          <h2 className="text-4xl font-extrabold text-navy dark:text-slate-100">Saved Experiences</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {savedExperiences.map((item) => (
              <SavedExperienceCard key={item.title} item={item} />
            ))}
          </div>
        </section>
      </main>

      <IndividualFooter />
    </div>
  );
}

function QuickActionCard({ item }) {
  const Icon = item.icon;
  const className = 'rounded-[1.5rem] border border-white bg-white p-6 shadow-card transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none';
  const content = (
    <>
      <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue/10 text-blue dark:bg-skyblue/10 dark:text-skyblue">
        <Icon size={24} />
      </div>
      <h3 className="text-xl font-extrabold text-navy dark:text-slate-100">{item.title}</h3>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{item.subtitle}</p>
    </>
  );

  if (item.to) {
    return (
      <Link to={item.to} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <article className={className}>
      {content}
    </article>
  );
}

function RecommendationCard({ item }) {
  return (
    <article className="group overflow-hidden rounded-[1.7rem] border border-white bg-white shadow-card transition duration-300 hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
      <div className="relative h-64 overflow-hidden">
        <img src={item.image} alt={item.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/65 via-transparent to-transparent" />
        <span className="absolute left-5 top-5 rounded-full bg-gold px-3 py-1 text-xs font-extrabold uppercase tracking-[0.08em] text-navy">
          AI Recommended
        </span>
        <button className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/88 text-navy backdrop-blur transition hover:bg-white dark:bg-slate-950/85 dark:text-slate-100">
          <Heart size={19} />
        </button>
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-2xl font-extrabold text-navy dark:text-slate-100">{item.title}</h3>
            <p className="mt-2 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <MapPin size={16} />
              {item.location}
            </p>
            <p className="mt-2 text-sm font-semibold text-slate-600 dark:text-slate-300">{item.category}</p>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-mist px-3 py-1 text-sm font-extrabold text-navy dark:bg-slate-950 dark:text-skyblue">
            <Star size={15} className="fill-gold text-gold" />
            {item.rating}
          </span>
        </div>
        <div className="mt-6 flex items-center justify-between">
          <p className="font-extrabold text-ink dark:text-slate-100">{item.price}</p>
          <a href="#recommendations" className="text-sm font-extrabold text-blue dark:text-skyblue">
            Details / Book
          </a>
        </div>
      </div>
    </article>
  );
}

function SavedExperienceCard({ item }) {
  return (
    <article className="overflow-hidden rounded-[1.4rem] border border-white bg-white shadow-card transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
      <img src={item.image} alt={item.title} className="h-36 w-full object-cover" />
      <div className="p-5">
        <h3 className="text-lg font-extrabold text-navy dark:text-slate-100">{item.title}</h3>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{item.location}</p>
      </div>
    </article>
  );
}

function IndividualFooter() {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-periwinkle/50 transition-colors duration-300 ease-in-out dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xl font-extrabold text-navy dark:text-slate-100">SATISFY AI</p>
          <p className="mt-3 text-xs uppercase tracking-[0.2em] text-slate-500">
            (c) 2024 SATISFY AI. Refined Intelligence for Global Hospitality.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-sm font-semibold text-slate-600 dark:text-slate-400">
          {['Privacy Policy', 'Terms of Service', 'Help Center', 'Partner Portal'].map((link) => (
            <a key={link} href="#saved" className="transition hover:text-navy dark:hover:text-skyblue">
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
