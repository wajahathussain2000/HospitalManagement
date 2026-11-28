'use client';

import { ProtectedRoute } from '@/components/ProtectedRoute';
import { UserRole } from '@/entities';
import PageComponent from '@/views/Emergency/CodeBluePage';

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={[UserRole.NURSE, UserRole.ADMIN, UserRole.SUPER_ADMIN]}>
      <PageComponent />
    </ProtectedRoute>
  );
}
