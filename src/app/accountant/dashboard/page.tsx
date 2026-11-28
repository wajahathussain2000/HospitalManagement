'use client';

import { ProtectedRoute } from '@/components/ProtectedRoute';
import { UserRole } from '@/entities';
import PageComponent from '@/views/Admin/BillingFinancePage';

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={[UserRole.ACCOUNTANT, UserRole.ADMIN, UserRole.SUPER_ADMIN]}>
      <PageComponent />
    </ProtectedRoute>
  );
}
