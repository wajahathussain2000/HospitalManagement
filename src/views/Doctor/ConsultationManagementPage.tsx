'use client';

import { MainLayout } from '@/components/Layout/MainLayout';
import ConsultationManagement from '@/components/Doctor/ConsultationManagement';

export default function ConsultationManagementPage() {
  return (
    <MainLayout>
      <ConsultationManagement />
    </MainLayout>
  );
}
