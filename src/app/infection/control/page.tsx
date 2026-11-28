'use client';

import { ProtectedRoute } from '@/components/ProtectedRoute';
import { UserRole } from '@/entities';
import PageComponent from '@/views/InfectionControl/InfectionControlPage';

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={[UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.NURSE]}>
      <PageComponent />
    </ProtectedRoute>
  );
}
