import { Metadata } from 'next';
import { SahyogAIDetailView } from './SahyogAIDetailView';

export const metadata: Metadata = {
  title: 'SahyogAI — Disaster Response & Relief Coordination | Ankit Kumar Sahu',
  description:
    'A bilingual, offline-first emergency assistance prototype designed for disaster-response scenarios in Visakhapatnam, integrating Telugu/English intake, AI-assisted voice triage, GPS hospital discovery, and PWA offline queuing.',
  openGraph: {
    title: 'SahyogAI — Disaster Response & Relief Coordination Platform',
    description:
      'AI-assisted disaster response and emergency coordination prototype designed for Visakhapatnam (Vizag), Andhra Pradesh.',
    images: ['/images/projects/sahyog-ai/sahyog-vizag-portal.jpg'],
  },
};

export default function SahyogAIPage() {
  return <SahyogAIDetailView />;
}
