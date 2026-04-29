import { ChevronDown, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import ChoiceCard from '../components/ChoiceCard.jsx';
import { choiceCards, features, images } from '../data/content.js';

export default function Home() {
  return (
    <div className="min-h-screen bg-soft transition-colors duration-300 ease-in-out dark:bg-slate-950">
      <Navbar />
      <main>
        <section className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl flex-col items-center justify-center px-5 py-20 text-center sm:px-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-gold/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-800 dark:text-gold">
            <Sparkles size={14} />
            Next Generation Platform
          </span>
          <h1 className="mt-9 max-w-5xl text-6xl font-extrabold leading-[0.95] tracking-tight text-navy dark:text-slate-100 md:text-8xl">
            Hospitality, Orchestrated by AI.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400">
            The refined platform for personal experiences and business excellence. Experience seamless luxury managed by intelligent orchestration.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-5 sm:flex-row">
            <Button href="#choice-preview">Get Started</Button>
            <Button href="#showcase" variant="secondary">View Showcase</Button>
          </div>
          <a href="#showcase" className="mt-28 flex flex-col items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-500">
            Scroll
            <ChevronDown size={18} />
          </a>
        </section>
        <section id="showcase" className="bg-periwinkle/38 py-20 transition-colors duration-300 dark:bg-slate-900/40">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 lg:grid-cols-6">
            <Card className="overflow-hidden lg:col-span-4">
              <div className="grid min-h-80 md:grid-cols-[0.9fr_2fr]">
                <img src={images.lobby} alt="Luxury hotel lobby" className="h-full min-h-72 w-full object-cover" />
                <div className="flex flex-col justify-center p-9">
                  <FeatureIcon feature={features[0]} />
                  <h2 className="mt-5 text-2xl font-extrabold text-navy dark:text-slate-100">{features[0].title}</h2>
                  <p className="mt-4 max-w-xl leading-7 text-slate-600 dark:text-slate-400">{features[0].description}</p>
                </div>
              </div>
            </Card>
            <Card className="bg-royal p-9 text-white dark:border-slate-700 dark:bg-slate-800 lg:col-span-2">
              <FeatureIcon feature={features[1]} />
              <h2 className="mt-6 text-2xl font-extrabold">{features[1].title}</h2>
              <p className="mt-4 leading-7 text-white/70">{features[1].description}</p>
              <div className="mt-10 flex items-center gap-2">
                <span className="h-7 w-7 rounded-full bg-white/90" />
                <span className="h-7 w-7 rounded-full bg-white/60" />
                <span className="h-7 w-7 rounded-full bg-white/35" />
                <span className="ml-3 text-xs text-white/70">Trusted by 500+ Luxury Brands</span>
              </div>
            </Card>
            <Card className="bg-periwinkle p-9 dark:bg-slate-900 lg:col-span-2">
              <div className="h-1.5 w-3/4 rounded-full bg-gradient-to-r from-gold via-gold to-white" />
              <p className="mt-8 text-4xl font-extrabold text-navy dark:text-slate-100">{features[2].stat}</p>
              <p className="mt-3 text-sm font-bold uppercase tracking-[0.16em] text-navy dark:text-slate-300">Efficiency Gain</p>
              <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">{features[2].description}</p>
            </Card>
            <Card className="overflow-hidden lg:col-span-4">
              <div className="grid min-h-80 md:grid-cols-2">
                <div className="flex flex-col justify-center p-9">
                  <h2 className="text-2xl font-extrabold text-navy dark:text-slate-100">Global Presence</h2>
                  <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">{features[3].description}</p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    {['New York', 'London', 'Tokyo'].map((city) => (
                      <span key={city} className="rounded-lg bg-periwinkle px-4 py-2 text-sm font-semibold text-navy dark:bg-slate-800 dark:text-skyblue">
                        {city}
                      </span>
                    ))}
                  </div>
                </div>
                <img src={images.mountain} alt="Global hospitality destination" className="h-full min-h-72 w-full object-cover" />
              </div>
            </Card>
          </div>
        </section>
        <section id="choice-preview" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="mb-12 text-center">
            <span className="inline-flex rounded-full bg-gold/15 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-800 dark:text-gold">
              AI-driven orchestration
            </span>
            <h2 className="mt-6 text-4xl font-extrabold text-navy dark:text-slate-100 md:text-5xl">Are you an individual or a business?</h2>
            <p className="mx-auto mt-5 max-w-2xl text-slate-600 dark:text-slate-400">
              Select your path to experience refined hospitality intelligence tailored to your needs.
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            {choiceCards.map((card) => (
              <ChoiceCard key={card.title} card={card} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function FeatureIcon({ feature }) {
  const Icon = feature.icon;
  return (
    <span className="inline-flex w-fit rounded-xl bg-blue/10 p-3 text-blue dark:bg-skyblue/10 dark:text-skyblue">
      <Icon size={23} />
    </span>
  );
}
