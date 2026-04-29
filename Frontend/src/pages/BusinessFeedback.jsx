import { FileUp, Sparkles, UploadCloud } from 'lucide-react';
import { useState } from 'react';
import BusinessPortalLayout from '../components/BusinessPortalLayout.jsx';
import Card from '../components/Card.jsx';
import { analyzeFeedback } from '../services/api';

const opportunities = [
  ['Service Responsiveness', '42 comments'],
  ['Room Cleanliness', '28 comments'],
  ['Pricing & Value', '15 comments'],
];

const insights = [
  'Guests praise the lobby team, but peak arrival queues are creating friction.',
  'Negative comments cluster around room readiness between 2 PM and 4 PM.',
  'Value perception improves when staff mention included wellness amenities.',
];

const quotes = [
  'The concierge made our anniversary feel effortless, but check-in took longer than expected.',
  'Room presentation was beautiful. The late-night service response could be faster.',
  'Every staff interaction felt thoughtful and personal. Pricing was the only surprise.',
];

export default function BusinessFeedback() {
  const [feedbackText, setFeedbackText] = useState('');
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState('');

  const sentimentValue = analysisResult?.sentiment || 'N/A';
  const keyIssues = Array.isArray(analysisResult?.keyIssues) && analysisResult.keyIssues.length > 0
    ? analysisResult.keyIssues
    : opportunities.map(([label]) => label);
  const summaryText = analysisResult?.summary || 'Run analysis to see AI summary for pasted guest feedback.';
  const suggestions = Array.isArray(analysisResult?.suggestions) && analysisResult.suggestions.length > 0
    ? analysisResult.suggestions
    : insights;

  const handleAnalyzeFeedback = async () => {
    if (!feedbackText.trim() || isAnalyzing) {
      setAnalysisError('Please paste feedback text before analyzing.');
      return;
    }

    setIsAnalyzing(true);
    setAnalysisError('');

    try {
      const response = await analyzeFeedback({ feedbackText: feedbackText.trim() });
      setAnalysisResult(response.analysis || null);
    } catch {
      setAnalysisError('Something went wrong. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <BusinessPortalLayout
      title="Feedback Analysis"
      subtitle="Leverage LuxeAI to orchestrate your customer sentiment data and distill actionable guest experience improvements."
    >
      <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-gold/15 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-amber-800 dark:text-gold">
        <Sparkles size={14} />
        SATISFY AI ACTIVE
      </div>

      <section className="grid gap-8 xl:grid-cols-[1.35fr_0.85fr]">
        <Card className="p-7">
          <h2 className="text-2xl font-extrabold text-navy dark:text-slate-100">Paste Reviews</h2>
          <textarea
            value={feedbackText}
            onChange={(event) => setFeedbackText(event.target.value)}
            className="mt-5 min-h-64 w-full resize-none rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5 text-ink outline-none transition-colors placeholder:text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
            placeholder="Paste guest reviews, survey exports, or social mentions here..."
          />
          <div className="mt-5 grid gap-5 md:grid-cols-[1fr_auto]">
            <label className="flex min-h-28 cursor-pointer flex-col items-center justify-center rounded-[1.5rem] border border-dashed border-blue/30 bg-blue/5 text-center text-sm font-bold text-navy transition hover:border-blue dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">
              <UploadCloud className="mb-2 text-blue dark:text-skyblue" size={28} />
              Drag .csv or .json
            </label>
            <button
              onClick={handleAnalyzeFeedback}
              disabled={isAnalyzing}
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-royal px-7 text-sm font-extrabold text-white transition hover:bg-navy disabled:cursor-not-allowed disabled:opacity-70 dark:bg-skyblue dark:text-slate-950 dark:hover:bg-blue"
            >
              <FileUp size={18} />
              {isAnalyzing ? 'Analyzing...' : 'Analyze Feedback'}
            </button>
          </div>
          {analysisError && <p className="mt-4 text-sm font-semibold text-red-500">{analysisError}</p>}
        </Card>

        <div className="space-y-8">
          <Card className="p-7 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">Sentiment</p>
            <p className="mt-4 text-5xl font-extrabold text-navy dark:text-slate-100">{sentimentValue}</p>
            <p className="mt-2 font-bold text-emerald-500">AI Sentiment Result</p>
          </Card>
          <Card className="p-7">
            <h2 className="text-2xl font-extrabold text-navy dark:text-slate-100">Top Opportunities</h2>
            <div className="mt-5 space-y-4">
              {keyIssues.map((issue, index) => (
                <div key={`${issue}-${index}`} className="flex items-center justify-between rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
                  <span className="font-bold text-ink dark:text-slate-100">{issue}</span>
                  <span className="text-sm font-bold text-blue dark:text-skyblue">Issue {index + 1}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      <section className="mt-8 grid gap-8 xl:grid-cols-[1fr_0.9fr]">
        <Card className="bg-navy p-7 text-white dark:border-slate-700 dark:bg-slate-800">
          <h2 className="text-2xl font-extrabold">Strategic AI Insights</h2>
          <p className="mt-4 rounded-2xl bg-white/10 p-4 text-sm leading-6 text-white/80">{summaryText}</p>
          <ul className="mt-6 space-y-4">
            {suggestions.map((item, index) => (
              <li key={item} className="rounded-2xl bg-white/10 p-4 text-sm leading-6 text-white/80">
                {index + 1}. 
                {item}
              </li>
            ))}
          </ul>
        </Card>

        <Card className="overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1556745757-8d76bdb6984b?auto=format&fit=crop&w=1000&q=85"
            alt="Luxury hotel lobby"
            className="h-64 w-full object-cover"
          />
          <div className="p-7">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-blue dark:text-skyblue">Operational Focus</p>
            <h2 className="mt-2 text-2xl font-extrabold text-navy dark:text-slate-100">Optimizing Lobby Traffic Flow</h2>
          </div>
        </Card>
      </section>

      <section className="mt-8">
        <h2 className="mb-5 text-2xl font-extrabold text-navy dark:text-slate-100">Highlighted Quotes</h2>
        <div className="grid gap-5 lg:grid-cols-3">
          {quotes.map((quote) => (
            <Card key={quote} className="p-6">
              <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">"{quote}"</p>
            </Card>
          ))}
        </div>
      </section>
    </BusinessPortalLayout>
  );
}
