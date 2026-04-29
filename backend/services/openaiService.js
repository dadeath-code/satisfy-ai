const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';

const getOutputText = (response) => {
  if (response.output_text) {
    return response.output_text;
  }

  const textParts = [];
  for (const item of response.output || []) {
    for (const content of item.content || []) {
      if (content.type === 'output_text' && content.text) {
        textParts.push(content.text);
      }
    }
  }

  return textParts.join('\n').trim();
};

const safeParseJSON = (value, fallback) => {
  try {
    return JSON.parse(value);
  } catch (error) {
    return fallback;
  }
};

const generateConciergeReply = async ({ message, location, preferences = [] }) => {
  const response = await openai.responses.create({
    model: MODEL,
    instructions:
      'You are SATISFY AI, a helpful AI hospitality concierge. Help users find places, plan experiences, suggest restaurants, hotels, activities, and travel ideas. Be polite, clear, practical, premium, and concise.',
    input: [
      `User message: ${message}`,
      location ? `Location: ${location}` : null,
      preferences.length ? `Preferences: ${preferences.join(', ')}` : null,
    ]
      .filter(Boolean)
      .join('\n'),
  });

  return getOutputText(response);
};

const generateTravelPlan = async ({ destination, days, budget, interests = [] }) => {
  const response = await openai.responses.create({
    model: MODEL,
    instructions:
      'You are SATISFY AI Travel Planner. Create elegant, practical, day-by-day travel itineraries for luxury hospitality guests. Include dining, transport, local experiences, pacing, and useful notes.',
    input: [
      `Destination: ${destination}`,
      `Days: ${days}`,
      budget ? `Budget: ${budget}` : null,
      interests.length ? `Interests: ${interests.join(', ')}` : null,
      'Return a clear day-by-day plan.',
    ]
      .filter(Boolean)
      .join('\n'),
  });

  return getOutputText(response);
};

const analyzeFeedback = async ({ feedbackText }) => {
  const response = await openai.responses.create({
    model: MODEL,
    instructions:
      'You are SATISFY AI Feedback Analyst for premium hospitality businesses. Return valid JSON only with keys: sentiment, keyIssues, aiSummary, suggestions. keyIssues and suggestions must be arrays of strings.',
    input: `Analyze this customer feedback:\n${feedbackText}`,
  });

  const text = getOutputText(response);
  const parsed = safeParseJSON(text, {
    sentiment: 'mixed',
    keyIssues: [],
    aiSummary: text || 'No summary available.',
    suggestions: [],
  });

  return {
    sentiment: parsed.sentiment || 'mixed',
    keyIssues: Array.isArray(parsed.keyIssues) ? parsed.keyIssues : [],
    aiSummary: parsed.aiSummary || parsed.summary || text || 'No summary available.',
    suggestions: Array.isArray(parsed.suggestions) ? parsed.suggestions : [],
  };
};

module.exports = {
  generateConciergeReply,
  generateTravelPlan,
  analyzeFeedback,
};
