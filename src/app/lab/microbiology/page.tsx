'use client';

import { ProtectedRoute } from '@/components/ProtectedRoute';
import { UserRole } from '@/entities';
import PageComponent from '@/views/Lab/MicrobiologyModulePage';

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={[UserRole.LAB_TECHNICIAN, UserRole.ADMIN, UserRole.SUPER_ADMIN]}>
      <PageComponent />
    </ProtectedRoute>
  );
}
