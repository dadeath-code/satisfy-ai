const SMSLog = require('../models/SMSLog');
const { ApiError } = require('../middleware/errorMiddleware');
const { sendBulkSMS, sendSMS } = require('../services/africaTalkingService');

const phoneRegex = /^\+[1-9]\d{7,14}$/;

const validatePhoneNumbers = (phoneNumbers) => {
  if (!Array.isArray(phoneNumbers) || phoneNumbers.length === 0) {
    throw new ApiError('At least one phone number is required', 400);
  }

  const invalidNumber = phoneNumbers.find((phoneNumber) => !phoneRegex.test(phoneNumber));
  if (invalidNumber) {
    throw new ApiError(`Invalid phone number: ${invalidNumber}`, 400);
  }
};

const sendIndividualSMS = async (req, res, next) => {
  const { phoneNumber, message } = req.body;

  try {
    if (!phoneNumber || !message) {
      throw new ApiError('Phone number and message are required', 400);
    }

    validatePhoneNumbers([phoneNumber]);

    const providerResponse = await sendSMS({ phoneNumber, message });

    await SMSLog.create({
      userId: req.user?._id,
      recipientNumbers: [phoneNumber],
      message,
      type: 'individual',
      status: 'sent',
      providerResponse,
    });

    res.json({
      success: true,
      message: 'SMS sent successfully',
      providerResponse,
    });
  } catch (error) {
    if (phoneNumber && message) {
      await SMSLog.create({
        userId: req.user?._id,
        recipientNumbers: [phoneNumber],
        message,
        type: 'individual',
        status: 'failed',
        providerResponse: { error: error.message },
      }).catch(() => null);
    }

    next(error);
  }
};

const sendBulkSMSController = async (req, res, next) => {
  const { phoneNumbers, message } = req.body;

  try {
    if (!message) {
      throw new ApiError('Message is required', 400);
    }

    validatePhoneNumbers(phoneNumbers);

    const providerResponse = await sendBulkSMS({ phoneNumbers, message });

    await SMSLog.create({
      userId: req.user?._id,
      recipientNumbers: phoneNumbers,
      message,
      type: 'bulk',
      status: 'sent',
      providerResponse,
    });

    res.json({
      success: true,
      message: 'Bulk SMS sent successfully',
      count: phoneNumbers.length,
      providerResponse,
    });
  } catch (error) {
    if (Array.isArray(phoneNumbers) && message) {
      await SMSLog.create({
        userId: req.user?._id,
        recipientNumbers: phoneNumbers,
        message,
        type: 'bulk',
        status: 'failed',
        providerResponse: { error: error.message },
      }).catch(() => null);
    }

    next(error);
  }
};

module.exports = {
  sendIndividualSMS,
  sendBulkSMSController,
};
