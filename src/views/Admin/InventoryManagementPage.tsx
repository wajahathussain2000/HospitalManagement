'use client';

import { MainLayout } from '@/components/Layout/MainLayout';
import InventoryManagement from '@/components/Admin/InventoryManagementEnhanced';

export default function InventoryManagementPage() {
  return (
    <MainLayout>
      <InventoryManagement />
    </MainLayout>
  );
}
