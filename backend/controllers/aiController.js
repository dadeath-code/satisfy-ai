const AIConversation = require('../models/AIConversation');
const FeedbackAnalysis = require('../models/FeedbackAnalysis');
const { ApiError } = require('../middleware/errorMiddleware');
const {
  analyzeFeedback,
  generateConciergeReply,
  generateTravelPlan,
} = require('../services/geminiService');

const concierge = async (req, res, next) => {
  try {
    const { message, location, preferences = [] } = req.body;

    if (!message) {
      throw new ApiError('Message is required', 400);
    }

    const reply = await generateConciergeReply({ message, location, preferences });

    await AIConversation.create({
      userId: req.user?._id,
      role: req.user?.role || 'individual',
      featureType: 'concierge',
      prompt: JSON.stringify({ message, location, preferences }),
      response: reply,
    });

    res.json({
      success: true,
      reply,
    });
  } catch (error) {
    next(error);
  }
};

const travelPlanner = async (req, res, next) => {
  try {
    const { destination, days, budget, interests = [] } = req.body;

    if (!destination || !days) {
      throw new ApiError('Destination and days are required', 400);
    }

    const plan = await generateTravelPlan({ destination, days, budget, interests });

    await AIConversation.create({
      userId: req.user?._id,
      role: req.user?.role || 'individual',
      featureType: 'travelPlanner',
      prompt: JSON.stringify({ destination, days, budget, interests }),
      response: plan,
    });

    res.json({
      success: true,
      plan,
    });
  } catch (error) {
    next(error);
  }
};

const feedbackAnalysis = async (req, res, next) => {
  try {
    const { feedbackText } = req.body;

    if (!feedbackText) {
      throw new ApiError('Feedback text is required', 400);
    }

    const analysis = await analyzeFeedback({ feedbackText });

    const savedAnalysis = await FeedbackAnalysis.create({
      businessId: req.user?._id,
      feedbackText,
      sentiment: analysis.sentiment,
      keyIssues: analysis.keyIssues,
      suggestions: analysis.suggestions,
      aiSummary: analysis.aiSummary,
    });

    await AIConversation.create({
      userId: req.user?._id,
      role: req.user?.role || 'business',
      featureType: 'feedbackAnalysis',
      prompt: feedbackText,
      response: analysis,
    });

    res.json({
      success: true,
      analysis: {
        id: savedAnalysis._id,
        sentiment: analysis.sentiment,
        keyIssues: analysis.keyIssues,
        summary: analysis.aiSummary,
        suggestions: analysis.suggestions,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  concierge,
  travelPlanner,
  feedbackAnalysis,
};
