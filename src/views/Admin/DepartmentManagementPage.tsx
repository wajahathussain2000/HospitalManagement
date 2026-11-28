'use client';

import { MainLayout } from '@/components/Layout/MainLayout';
import DepartmentManagement from '@/components/Admin/DepartmentManagementEnhanced';

export default function DepartmentManagementPage() {
  return (
    <MainLayout>
      <DepartmentManagement />
    </MainLayout>
  );
}
