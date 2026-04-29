import {
  BarChart3,
  BellRing,
  Bot,
  BriefcaseBusiness,
  Building2,
  CalendarCheck,
  ChartNoAxesCombined,
  Globe2,
  Heart,
  Hotel,
  LineChart,
  Map,
  MessageSquareText,
  Mic2,
  Plane,
  Sparkles,
  Star,
  UsersRound,
  Zap,
} from 'lucide-react';

export const images = {
  lobby: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1400&q=85',
  suite: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85',
  office: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85',
  chandelier: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1100&q=85',
  resort: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85',
  mountain: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85',
};

export const navItems = ['Explore', 'Concierge', 'Analytics', 'Properties'];

export const features = [
  {
    title: 'Invisible Orchestration',
    description:
      'AI handles guest preferences, service timing, and operational logistics so teams can focus on the human touch.',
    icon: Bot,
  },
  {
    title: 'Predictive Excellence',
    description:
      'Anticipate guest needs before they arise with refined data intelligence and behavioral modeling.',
    icon: ChartNoAxesCombined,
    dark: true,
  },
  {
    title: 'Efficiency Gain',
    stat: '94%',
    description: 'Streamlined property operations through intelligent workflow management systems.',
    icon: Zap,
  },
  {
    title: 'Global Presence',
    description:
      'Manage properties across time zones with localized AI responses that preserve your brand voice.',
    icon: Globe2,
  },
];

export const choiceCards = [
  {
    title: 'Individual',
    subtitle: 'Elevate your personal journey with smart tools designed for the modern explorer.',
    to: '/signup/individual',
    image: images.suite,
    action: 'Get Started',
    icon: Plane,
    points: [
      ['Discover curated destinations', Map],
      ['Plan seamless itineraries', CalendarCheck],
      ['Save your favorite stays', Heart],
    ],
  },
  {
    title: 'Business',
    subtitle: 'Optimize your portfolio with enterprise-grade intelligence and AI automation.',
    to: '/signup/business',
    image: images.office,
    action: 'Request Demo',
    icon: BriefcaseBusiness,
    points: [
      ['Analyze revenue streams', LineChart],
      ['Improve operational efficiency', BarChart3],
      ['Voice AI concierge services', Mic2],
    ],
  },
];

export const stats = [
  { label: 'Customer Satisfaction', value: '98.4%', trend: '+4.2%', icon: Star },
  { label: 'Monthly Revenue', value: '$142,500', trend: '+12.8%', icon: BriefcaseBusiness },
  { label: 'Active Reviews', value: '1,284', trend: 'Stable', icon: MessageSquareText },
];

export const recommendations = [
  {
    title: 'Optimize Check-in Voice Flow',
    copy: 'Data suggests a 12% drop-off in guest engagement during the amenities phase of the voice concierge.',
    action: 'Review Flow',
    accent: 'gold',
  },
  {
    title: 'Revenue Opportunity: Late Checkout',
    copy: 'System predicts high demand for late check-outs this weekend at Azure Residences.',
    action: 'Apply Pricing',
  },
  {
    title: 'Personalized Greeting Update',
    copy: 'Loyalty guests mentioned missing local recommendations in their last survey.',
    action: 'Update Script',
  },
];

export const sidebarItems = [
  ['Dashboard', Hotel],
  ['Feedback', MessageSquareText],
  ['Insights', ChartNoAxesCombined],
  ['Voice Services', Mic2],
  ['Profile', UsersRound],
  ['Settings', BellRing],
];

export const statusRows = ['Voice AI Orchestrator', 'Concierge Response API', 'Sentiment Engine'];
