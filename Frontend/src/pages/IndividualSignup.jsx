import AuthLayout from '../components/AuthLayout.jsx';
import SignupForm from '../components/SignupForm.jsx';
import { images } from '../data/content.js';

export default function IndividualSignup() {
  return (
    <AuthLayout
      image={images.suite}
      badge="AI orchestrated hospitality"
      title="Elevate every stay to an exceptional experience."
      copy="Join the most sophisticated network of premium property orchestration and personalized travel intelligence."
    >
      <SignupForm type="individual" />
    </AuthLayout>
  );
}
