const mongoose = require('mongoose');

const smsLogSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  recipientNumbers: {
    type: [String],
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ['individual', 'bulk'],
    required: true,
  },
  status: {
    type: String,
    default: 'pending',
  },
  providerResponse: {
    type: mongoose.Schema.Types.Mixed,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('SMSLog', smsLogSchema);
