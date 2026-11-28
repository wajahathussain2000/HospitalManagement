'use client';

import { MainLayout } from '@/components/Layout/MainLayout';
import WardManagement from '@/components/Admin/WardManagementEnhanced';

export default function WardManagementPage() {
  return (
    <MainLayout>
      <WardManagement />
    </MainLayout>
  );
}
