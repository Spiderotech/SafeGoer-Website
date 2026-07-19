import {
  BookOpen,
  BotMessageSquare,
  Download,
  HelpCircle,
  MailWarning,
  MessageSquareWarning,
  QrCode,
  ShieldCheck,
  Sparkles,
  Waypoints,
} from 'lucide-react'

export const navItems = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Scam Library', href: '#library' },
  { label: 'Safety Score', href: '#safety-score' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Blog', href: '/blog' },
]

export const heroScanCards = [
  { label: 'URL Check', icon: ShieldCheck, status: 'Safe' },
  { label: 'QR Scan', icon: QrCode, status: 'Verified' },
  { label: 'SMS Scan', icon: MessageSquareWarning, status: 'Protected' },
  { label: 'Email Scan', icon: MailWarning, status: 'Clean' },
]

export const stats = [
  { value: '8+', label: 'Security Modules' },
  { value: '25K+', label: 'Protected Users' },
  { value: '100K+', label: 'Checks' },
  { value: '4.8★', label: 'Rating' },
]

export const sectionBlueprints = [
  {
    id: 'features',
    eyebrow: 'Features',
    title: 'Protection modules for modern scam detection.',
    body: 'Prepared for URL, QR, SMS, email, and behavioral risk-check sections.',
    icon: Sparkles,
  },
  {
    id: 'technology',
    eyebrow: 'Technology',
    title: 'Detection logic, signal scoring, and safety intelligence.',
    body: 'Ready for model, scanner, threat database, and confidence score storytelling.',
    icon: Waypoints,
  },
  {
    id: 'library',
    eyebrow: 'Library',
    title: 'A safety library users can trust before they click.',
    body: 'Prepared for scam education, known attack types, and prevention guides.',
    icon: BookOpen,
  },
  {
    id: 'faq',
    eyebrow: 'FAQ',
    title: 'Answers for users before they download.',
    body: 'Ready for privacy, accuracy, platform support, and pricing questions.',
    icon: HelpCircle,
  },
  {
    id: 'download',
    eyebrow: 'Download',
    title: 'Download CTA section for app-store conversion.',
    body: 'Prepared for app badges, phone preview, trust notes, and final CTA copy.',
    icon: Download,
  },
]

export const faqItems = [
  {
    question: 'Does SafeGoer replace common sense?',
    answer:
      'No. SafeGoer is planned as a risk signal and safety layer that helps users pause before trusting suspicious content.',
  },
  {
    question: 'Can the app scan multiple scam formats?',
    answer:
      'The landing page structure is prepared for URL, QR, SMS, and email scanning modules.',
  },
  {
    question: 'Is this ready for final UI?',
    answer:
      'Yes. The file structure is ready for section-by-section design implementation.',
  },
]

export const assistantHighlights = [
  {
    label: 'Scam pattern analysis',
    icon: BotMessageSquare,
  },
  {
    label: 'Trust score presentation',
    icon: ShieldCheck,
  },
]
