'use client';

import { MainLayout } from '@/components/Layout/MainLayout';
import DoctorNotifications from '@/components/Doctor/DoctorNotifications';

export default function DoctorNotificationsPage() {
  return (
    <MainLayout>
      <DoctorNotifications />
    </MainLayout>
  );
}
