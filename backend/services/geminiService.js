const { GoogleGenAI } = require('@google/genai');

const MODEL = process.env.GEMINI_MODEL || 'gemini-2.0-flash';

const getGeminiClient = () => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is required');
  }

  return new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });
};

const getOutputText = (response) => {
  if (response?.text) {
    return response.text.trim();
  }

  const parts = response?.candidates?.flatMap((candidate) => candidate.content?.parts || []) || [];
  return parts
    .map((part) => part.text)
    .filter(Boolean)
    .join('\n')
    .trim();
};

const safeParseJSON = (value, fallback) => {
  try {
    return JSON.parse(value);
  } catch (error) {
    return fallback;
  }
};

const generateContent = async ({ systemInstruction, contents, json = false }) => {
  const ai = getGeminiClient();
  const response = await ai.models.generateContent({
    model: MODEL,
    contents,
    config: {
      systemInstruction,
      ...(json ? { responseMimeType: 'application/json' } : {}),
    },
  });

  return getOutputText(response);
};

const generateConciergeReply = async ({ message, location, preferences = [] }) => {
  return generateContent({
    systemInstruction:
      'You are SATISFY AI, a helpful AI hospitality concierge. Help users find places, plan experiences, suggest restaurants, hotels, activities, and travel ideas. Be polite, clear, practical, premium, and concise.',
    contents: [
      `User message: ${message}`,
      location ? `Location: ${location}` : null,
      preferences.length ? `Preferences: ${preferences.join(', ')}` : null,
    ]
      .filter(Boolean)
      .join('\n'),
  });
};

const generateTravelPlan = async ({ destination, days, budget, interests = [] }) => {
  return generateContent({
    systemInstruction:
      'You are SATISFY AI Travel Planner. Create elegant, practical, day-by-day travel itineraries for luxury hospitality guests. Include dining, transport, local experiences, pacing, and useful notes.',
    contents: [
      `Destination: ${destination}`,
      `Days: ${days}`,
      budget ? `Budget: ${budget}` : null,
      interests.length ? `Interests: ${interests.join(', ')}` : null,
      'Return a clear day-by-day plan.',
    ]
      .filter(Boolean)
      .join('\n'),
  });
};

const analyzeFeedback = async ({ feedbackText }) => {
  const text = await generateContent({
    systemInstruction:
      'You are SATISFY AI Feedback Analyst for premium hospitality businesses. Return valid JSON only with keys: sentiment, keyIssues, aiSummary, suggestions. keyIssues and suggestions must be arrays of strings.',
    contents: `Analyze this customer feedback:\n${feedbackText}`,
    json: true,
  });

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
