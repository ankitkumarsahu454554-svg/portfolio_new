import React from 'react';
import type { Metadata } from 'next';
import { ProjectsView } from '@/app/projects/ProjectsView';

export const metadata: Metadata = {
  title: 'Projects | Ankit Kumar Sahu — AI/ML & Software Engineering',
  description:
    'Technical projects by Ankit Kumar Sahu: Rare Disease Prediction AI (PyTorch), MediKiosk Medical OCR (FastAPI/React), and SecureWipe Enterprise (NIST SP 800-88).',
};

export default function WorkPage() {
  return <ProjectsView />;
}
