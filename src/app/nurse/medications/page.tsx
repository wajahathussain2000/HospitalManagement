'use client';

import { ProtectedRoute } from '@/components/ProtectedRoute';
import { UserRole } from '@/entities';
import PageComponent from '@/views/MedicationSafety/MedicationSafetyPage';

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={[UserRole.NURSE, UserRole.ADMIN, UserRole.SUPER_ADMIN]}>
      <PageComponent />
    </ProtectedRoute>
  );
}
