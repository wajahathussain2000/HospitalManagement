'use client';

import { ProtectedRoute } from '@/components/ProtectedRoute';
import { UserRole } from '@/entities';
import PageComponent from '@/views/StaffScheduling/StaffSchedulingPage';

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={[UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.HR_MANAGER]}>
      <PageComponent />
    </ProtectedRoute>
  );
}
