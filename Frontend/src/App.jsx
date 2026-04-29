import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Choice from './pages/Choice.jsx';
import IndividualSignup from './pages/IndividualSignup.jsx';
import BusinessSignup from './pages/BusinessSignup.jsx';
import IndividualLogin from './pages/IndividualLogin.jsx';
import BusinessLogin from './pages/BusinessLogin.jsx';
import BusinessDashboard from './pages/BusinessDashboard.jsx';
import BusinessBulkSMS from './pages/BusinessBulkSMS.jsx';
import BusinessFeedback from './pages/BusinessFeedback.jsx';
import BusinessInsights from './pages/BusinessInsights.jsx';
import BusinessProfile from './pages/BusinessProfile.jsx';
import BusinessSMSPricing from './pages/BusinessSMSPricing.jsx';
import BusinessVoiceServices from './pages/BusinessVoiceServices.jsx';
import IndividualDashboard from './pages/IndividualDashboard.jsx';
import IndividualSMS from './pages/IndividualSMS.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/choice" element={<Choice />} />
      <Route path="/signup/individual" element={<IndividualSignup />} />
      <Route path="/signup/business" element={<BusinessSignup />} />
      <Route path="/login/individual" element={<IndividualLogin />} />
      <Route path="/login/business" element={<BusinessLogin />} />
      <Route
        path="/business-dashboard"
        element={
          <ProtectedRoute role="business">
            <BusinessDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/business"
        element={
          <ProtectedRoute role="business">
            <Navigate to="/business-dashboard" replace />
          </ProtectedRoute>
        }
      />
      <Route
        path="/business/insights"
        element={
          <ProtectedRoute role="business">
            <BusinessInsights />
          </ProtectedRoute>
        }
      />
      <Route
        path="/business/feedback"
        element={
          <ProtectedRoute role="business">
            <BusinessFeedback />
          </ProtectedRoute>
        }
      />
      <Route
        path="/business/voice-services"
        element={
          <ProtectedRoute role="business">
            <BusinessVoiceServices />
          </ProtectedRoute>
        }
      />
      <Route
        path="/business/bulk-sms"
        element={
          <ProtectedRoute role="business">
            <BusinessBulkSMS />
          </ProtectedRoute>
        }
      />
      <Route
        path="/business/sms-pricing"
        element={
          <ProtectedRoute role="business">
            <BusinessSMSPricing />
          </ProtectedRoute>
        }
      />
      <Route
        path="/business/profile"
        element={
          <ProtectedRoute role="business">
            <BusinessProfile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/individual"
        element={
          <ProtectedRoute role="individual">
            <IndividualDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/individual/sms"
        element={
          <ProtectedRoute role="individual">
            <IndividualSMS />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
