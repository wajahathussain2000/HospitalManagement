'use client';

import { ProtectedRoute } from '@/components/ProtectedRoute';
import PageComponent from '@/views/dashboard/RoleBasedDashboard';

export default function Page() {
  return (
    <ProtectedRoute>
      <PageComponent />
    </ProtectedRoute>
  );
}
