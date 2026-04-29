const express = require('express');
const {
  concierge,
  feedbackAnalysis,
  travelPlanner,
} = require('../controllers/aiController');
const { authorize, protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/concierge', protect, authorize('individual', 'business'), concierge);
router.post('/travel-planner', protect, authorize('individual', 'business'), travelPlanner);
router.post('/feedback-analysis', protect, authorize('business'), feedbackAnalysis);

module.exports = router;
