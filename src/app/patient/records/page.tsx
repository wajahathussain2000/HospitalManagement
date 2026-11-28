'use client';

import { ProtectedRoute } from '@/components/ProtectedRoute';
import { UserRole } from '@/entities';
import PageComponent from '@/views/PatientPortal/EnhancedPatientPortalPage';

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={[UserRole.PATIENT]}>
      <PageComponent />
    </ProtectedRoute>
  );
}
