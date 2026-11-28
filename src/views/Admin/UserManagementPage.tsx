'use client';

import { MainLayout } from '@/components/Layout/MainLayout';
import UserManagement from '@/components/Admin/UserManagementSimple';

export default function UserManagementPage() {
  return (
    <MainLayout>
      <UserManagement />
    </MainLayout>
  );
}
