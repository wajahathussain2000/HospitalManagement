'use client';

import { ProtectedRoute } from '@/components/ProtectedRoute';
import { UserRole } from '@/entities';
import PageComponent from '@/views/Inventory/AdvancedInventoryPage';

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={[UserRole.ADMIN, UserRole.SUPER_ADMIN]}>
      <PageComponent />
    </ProtectedRoute>
  );
}
