'use client';

import { MainLayout } from '@/components/Layout/MainLayout';
import MedicationSafetyDashboard from '@/components/MedicationSafety/MedicationSafetyDashboard';

export default function MedicationSafetyPage() {
  return (
    <MainLayout>
      <MedicationSafetyDashboard />
    </MainLayout>
  );
}

