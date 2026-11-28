'use client';

import { MainLayout } from '@/components/Layout/MainLayout';
import EPrescriptionManagement from '@/components/Doctor/EPrescriptionManagement';

export default function EPrescriptionManagementPage() {
  return (
    <MainLayout>
      <EPrescriptionManagement />
    </MainLayout>
  );
}
