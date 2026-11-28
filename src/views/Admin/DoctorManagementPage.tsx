'use client';

import { MainLayout } from '@/components/Layout/MainLayout';
import DoctorManagement from '@/components/Admin/DoctorManagementEnhanced';

export default function DoctorManagementPage() {
  return (
    <MainLayout>
      <DoctorManagement />
    </MainLayout>
  );
}
