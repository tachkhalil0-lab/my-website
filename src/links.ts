export const BITDEFENDER_AFFILIATE_URL =
  'https://www.bitdefender.com/en-us/business/small-business-security?ref=b2b-security-guide';

export interface BenefitItem {
  number: string;
  title: string;
  description: string;
  detail: string;
  iconName: 'shield' | 'dashboard' | 'building';
}

export const BENEFITS: BenefitItem[] = [
  {
    number: '01',
    title: 'Strong Protection',
    description: 'Protect your business against ransomware, phishing, and online threats.',
    detail:
      'Multi-layered endpoint security built to detect malicious files, suspicious links, and anomalous behavior before disruption spreads across company devices.',
    iconName: 'shield',
  },
  {
    number: '02',
    title: 'Simple Management',
    description: 'Manage security for your team from one dashboard.',
    detail:
      'Review device status, deploy security updates, and enforce consistent policies for in-office and remote computers from a single browser-based GravityZone console.',
    iconName: 'dashboard',
  },
  {
    number: '03',
    title: 'Built for Business',
    description: 'Designed for small businesses, startups, and growing teams.',
    detail:
      'Add new laptops or workstations as you hire without rebuilding your infrastructure or hiring a dedicated security operations team.',
    iconName: 'building',
  },
];

export interface StepItem {
  step: string;
  title: string;
  detail: string;
}

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    step: '01',
    title: 'Choose the right Bitdefender Business plan.',
    detail:
      'Select coverage matched to your device count—whether you are protecting a solo consultancy, an agency team, or a multi-department startup.',
  },
  {
    step: '02',
    title: 'Deploy protection to your devices.',
    detail:
      'Send lightweight installation links directly from the GravityZone console to Windows, macOS, or Linux workstations in minutes.',
  },
  {
    step: '03',
    title: 'Manage security from one dashboard.',
    detail:
      'Monitor endpoint health, view threat alerts, and keep every team member protected from a unified cloud workspace.',
  },
];

export interface TeamProfile {
  id: string;
  label: string;
  audience: string;
  recommendedFocus: string;
  deploymentNote: string;
}

export const TEAM_PROFILES: TeamProfile[] = [
  {
    id: 'small',
    label: '1–10 Devices',
    audience: 'Freelancers, solo founders, and boutique agencies',
    recommendedFocus: 'Bitdefender Small Office Security / GravityZone Business',
    deploymentNote:
      'Quick browser setup with zero dedicated IT server required. Protect laptops, desktops, and mobile work devices in one view.',
  },
  {
    id: 'growing',
    label: '11–50 Devices',
    audience: 'Growing startups, distributed teams, and local firms',
    recommendedFocus: 'GravityZone Business Security',
    deploymentNote:
      'Centralized policy templates, scheduled scans, and automated phishing defense across hybrid and remote staff.',
  },
  {
    id: 'midsize',
    label: '50+ Devices',
    audience: 'IT managers overseeing multi-office or scaling teams',
    recommendedFocus: 'GravityZone Business Security Premium / Enterprise',
    deploymentNote:
      'Granular role permissions, risk analytics, and streamlined onboarding as new endpoints join your organization.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'suitable-small',
    question: 'Is Bitdefender Business suitable for small companies?',
    answer:
      'Yes. Bitdefender Business is designed for small businesses, startups, and growing teams.',
  },
  {
    id: 'multiple-devices',
    question: 'Can I manage multiple devices?',
    answer:
      'Yes. You can manage security for multiple devices from a central dashboard.',
  },
  {
    id: 'ransomware-protection',
    question: 'Does it protect against ransomware?',
    answer:
      'Bitdefender Business includes protection designed to help defend against ransomware and other online threats.',
  },
];
