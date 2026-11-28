'use client';

import { ProtectedRoute } from '@/components/ProtectedRoute';
import { UserRole } from '@/entities';
import PageComponent from '@/views/Doctor/DoctorNotificationsPage';

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={[UserRole.DOCTOR]}>
      <PageComponent />
    </ProtectedRoute>
  );
}
