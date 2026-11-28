'use client';

import { ProtectedRoute } from '@/components/ProtectedRoute';
import { UserRole } from '@/entities';
import { MainLayout } from '@/components/Layout/MainLayout';
import PageComponent from '@/components/Receptionist/ReceptionistDashboard';

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={[UserRole.RECEPTIONIST, UserRole.ADMIN, UserRole.SUPER_ADMIN]}>
      <MainLayout>
        <PageComponent />
      </MainLayout>
    </ProtectedRoute>
  );
}
