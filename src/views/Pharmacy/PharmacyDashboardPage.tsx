'use client';

import { MainLayout } from '@/components/Layout/MainLayout';
import PharmacyDashboard from '@/components/Pharmacy/PharmacyDashboard';

export default function PharmacyDashboardPage() {
  return (
    <MainLayout>
      <PharmacyDashboard />
    </MainLayout>
  );
}
