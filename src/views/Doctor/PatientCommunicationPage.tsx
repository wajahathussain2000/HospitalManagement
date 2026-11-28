'use client';

import { MainLayout } from '@/components/Layout/MainLayout';
import PatientCommunication from '@/components/Doctor/PatientCommunication';

export default function PatientCommunicationPage() {
  return (
    <MainLayout>
      <PatientCommunication />
    </MainLayout>
  );
}
