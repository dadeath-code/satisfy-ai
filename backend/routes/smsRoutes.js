const express = require('express');
const {
  sendBulkSMSController,
  sendIndividualSMS,
} = require('../controllers/smsController');
const { authorize, protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/send', protect, authorize('individual'), sendIndividualSMS);
router.post('/bulk', protect, authorize('business'), sendBulkSMSController);

module.exports = router;
