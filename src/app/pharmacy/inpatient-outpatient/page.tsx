'use client';

import { ProtectedRoute } from '@/components/ProtectedRoute';
import { UserRole } from '@/entities';
import PageComponent from '@/views/Pharmacy/InpatientOutpatientIntegrationPage';

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={[UserRole.PHARMACIST, UserRole.ADMIN, UserRole.SUPER_ADMIN]}>
      <PageComponent />
    </ProtectedRoute>
  );
}
