import recipeHub from '../assets/recipeHub.png';
import DRrafa from '../assets/DRrafa.png';
import OdontoPrime from '../assets/OdontoPrime.png';
import presti from '../assets/presti.png';
import FlorQuintal from '../assets/FlorQuintal.png';
import dashTwi from '../assets/dashTwi.png';

export const projects = [
  {
    id: 1,
    title: 'RecipeHub',
    role: 'FULL-STACK DEV',
    tags: ['React', 'Node.js', 'Integrado com IA'],
    imageUrl: recipeHub,
    link: 'https://receitashub.vercel.app/',
    qaLogs: [
      '>_ test_ai_integration.sh',
      '> Running AI prompt assertions...',
      '> Response time: 112ms (p99)',
      '> DB Query optimized: 0.04s',
      '> ✓ All assertions passed'
    ]
  },
  {
    id: 2,
    title: 'Rafa-dentista',
    role: 'Front-Dev',
    tags: ['React', 'JS'],
    imageUrl: DRrafa,
    link: 'https://rafa-dentista.vercel.app/',
    qaLogs: [
      '>_ run_ui_tests.sh',
      '> Checking responsive breakpoints...',
      '> Simulating mobile interactions...',
      '> Accessibility score: 100',
      '> ✓ 0 errors detected'
    ]
  },
  {
    id: 3,
    title: 'Clinica OdontoPrime',
    role: 'Front-Dev',
    tags: ['React', 'JS'],
    imageUrl: OdontoPrime,
    link: 'https://primesmile.vercel.app/',
    qaLogs: [
      '>_ stress_test_booking.sh',
      '> Running stress test...',
      '> Simulating concurrent scheduling...',
      '> Memory usage: stable at 64MB',
      '> ✓ System operational'
    ]
  },
  // NOVOS TRABALHOS ADICIONADOS
  {
    id: 4,
    title: 'Legal Brilliance',
    role: 'Front-End Dev',
    tags: ['React', 'Tailwind', 'Landing Page'],
    imageUrl: presti,
    link: 'https://legal-brilliance-landing.vercel.app/',
    qaLogs: [
      '>_ audit_lighthouse_score.sh',
      '> Auditing performance & SEO...',
      '> Cumulative Layout Shift: 0.00',
      '> Interactive: 0.8s',
      '> ✓ Perfect 100/100 score'
    ]
  },
  {
    id: 5,
    title: 'Flor de Quintal',
    role: 'Front-End Dev',
    tags: ['React', 'CSS', 'E-Commerce'],
    imageUrl: FlorQuintal,
    link: 'https://flor-de-quintal.vercel.app/',
    qaLogs: [
      '>_ audit_checkout_flow.sh',
      '> Testing cart state persistence...',
      '> Simulating payment gateway hooks...',
      '> Cart local storage synced',
      '> ✓ checkout_flow: SUCCESS'
    ]
  },
  {
    id: 6,
    title: 'Twitch Dashboard',
    role: 'Full-Stack Dev',
    tags: ['React', 'Twitch API', 'Charts'],
    imageUrl: dashTwi,
    link: 'https://dash-twitch.vercel.app/',
    qaLogs: [
      '>_ test_stream_api_ingest.sh',
      '> Fetching concurrent live stream statistics...',
      '> Parsing JSON payload from twitch client...',
      '> Chart rendering latency: 45ms',
      '> ✓ Data ingestion: OPERATIONAL'
    ]
  }
];