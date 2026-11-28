'use client';

import { ProtectedRoute } from '@/components/ProtectedRoute';
import { UserRole } from '@/entities';
import PageComponent from '@/views/HR/PerformanceManagementPage';

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={[UserRole.HR_MANAGER, UserRole.ADMIN, UserRole.SUPER_ADMIN]}>
      <PageComponent />
    </ProtectedRoute>
  );
}
