'use client';

import { MainLayout } from '@/components/Layout/MainLayout';
import EmergencyDashboard from '@/components/Emergency/EmergencyDashboard';

export default function EmergencyDashboardPage() {
  return (
    <MainLayout>
      <EmergencyDashboard />
    </MainLayout>
  );
}

