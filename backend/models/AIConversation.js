const mongoose = require('mongoose');

const aiConversationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  role: {
    type: String,
    enum: ['individual', 'business'],
    required: true,
  },
  featureType: {
    type: String,
    enum: ['concierge', 'travelPlanner', 'feedbackAnalysis'],
    required: true,
  },
  prompt: {
    type: String,
    required: true,
  },
  response: {
    type: mongoose.Schema.Types.Mixed,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('AIConversation', aiConversationSchema);
