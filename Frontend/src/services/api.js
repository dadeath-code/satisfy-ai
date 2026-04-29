const API_URL = import.meta.env.VITE_API_URL;

function getAuthToken() {
  return (
    window.localStorage.getItem('token') ||
    window.localStorage.getItem('authToken') ||
    window.localStorage.getItem('accessToken') ||
    ''
  );
}

async function request(endpoint, data, fallbackErrorMessage) {
  const token = getAuthToken();

  try {
    const res = await fetch(`${API_URL}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(data),
    });

    const result = await res.json().catch(() => ({}));

    if (!res.ok) {
      throw new Error(result.message || fallbackErrorMessage);
    }

    return result;
  } catch {
    throw new Error(fallbackErrorMessage || 'Something went wrong. Please try again.');
  }
}

export function sendConciergeMessage(data) {
  return request('/api/ai/concierge', data, 'Failed to contact AI Concierge');
}

export function generateTravelPlan(data) {
  return request('/api/ai/travel-planner', data, 'Failed to generate travel plan');
}

export function sendIndividualSMS(data) {
  return request('/api/sms/send', data, 'Failed to send SMS');
}

export function analyzeFeedback(data) {
  return request('/api/ai/feedback-analysis', data, 'Failed to analyze feedback');
}

export function sendBulkSMS(data) {
  return request('/api/sms/bulk', data, 'Failed to send bulk SMS');
}