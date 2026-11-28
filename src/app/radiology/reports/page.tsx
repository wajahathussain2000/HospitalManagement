'use client';

import { ProtectedRoute } from '@/components/ProtectedRoute';
import { UserRole } from '@/entities';
import PageComponent from '@/views/AIImageAnalysis/AIImageAnalysisPage';

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={[UserRole.RADIOLOGIST, UserRole.ADMIN, UserRole.SUPER_ADMIN]}>
      <PageComponent />
    </ProtectedRoute>
  );
}
