import AuthLayout from '../components/AuthLayout.jsx';
import SignupForm from '../components/SignupForm.jsx';
import { images } from '../data/content.js';

export default function BusinessSignup() {
  return (
    <AuthLayout
      image={images.office}
      badge="Business intelligence"
      title="Orchestrate luxury at scale."
      copy="Join the world's most prestigious hospitality brands using SATISFY to automate excellence and refine guest experiences through artificial intelligence."
      stats={[{ value: '500+', label: 'Elite Properties' }, { value: '99.9%', label: 'Uptime Reliability' }]}
    >
      <SignupForm type="business" />
    </AuthLayout>
  );
}
