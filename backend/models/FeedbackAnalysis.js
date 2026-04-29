const mongoose = require('mongoose');

const feedbackAnalysisSchema = new mongoose.Schema({
  businessId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  feedbackText: {
    type: String,
    required: true,
  },
  sentiment: {
    type: String,
    required: true,
  },
  keyIssues: {
    type: [String],
    default: [],
  },
  suggestions: {
    type: [String],
    default: [],
  },
  aiSummary: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('FeedbackAnalysis', feedbackAnalysisSchema);
