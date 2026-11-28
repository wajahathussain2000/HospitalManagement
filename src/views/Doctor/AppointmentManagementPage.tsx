'use client';

import { MainLayout } from '@/components/Layout/MainLayout';
import AppointmentManagement from '@/components/Doctor/AppointmentManagement';

export default function AppointmentManagementPage() {
  return (
    <MainLayout>
      <AppointmentManagement />
    </MainLayout>
  );
}
