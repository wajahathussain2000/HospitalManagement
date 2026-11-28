'use client';

import { MainLayout } from '@/components/Layout/MainLayout';
import InventoryManagement from '@/components/Pharmacy/InventoryManagement';

export default function InventoryManagementPage() {
  return (
    <MainLayout>
      <InventoryManagement />
    </MainLayout>
  );
}
