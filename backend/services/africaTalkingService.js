const africastalking = require('africastalking');

const getSMSClient = () => {
  const username = process.env.AFRICASTALKING_USERNAME;
  const apiKey = process.env.AFRICASTALKING_API_KEY;

  if (!username || !apiKey) {
    throw new Error('AFRICASTALKING_USERNAME and AFRICASTALKING_API_KEY are required');
  }

  const client = africastalking({
    username,
    apiKey,
  });

  return client.SMS;
};

const buildOptions = ({ to, message }) => {
  const options = {
    to,
    message,
    enqueue: true,
  };

  if (process.env.AFRICASTALKING_SENDER_ID) {
    options.senderId = process.env.AFRICASTALKING_SENDER_ID;
  }

  return options;
};

const sendSMS = async ({ phoneNumber, message }) => {
  const sms = getSMSClient();
  const response = await sms.send(buildOptions({ to: [phoneNumber], message }));

  return {
    sandbox: process.env.AFRICASTALKING_USERNAME === 'sandbox',
    response,
  };
};

const sendBulkSMS = async ({ phoneNumbers, message }) => {
  const sms = getSMSClient();
  const response = await sms.send(buildOptions({ to: phoneNumbers, message }));

  return {
    sandbox: process.env.AFRICASTALKING_USERNAME === 'sandbox',
    response,
  };
};

module.exports = {
  sendSMS,
  sendBulkSMS,
};
