'use client';

import { ProtectedRoute } from '@/components/ProtectedRoute';
import { UserRole } from '@/entities';
import PageComponent from '@/views/ClinicalDecisionSupport/ClinicalDecisionSupportPage';

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={[UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR]}>
      <PageComponent />
    </ProtectedRoute>
  );
}
