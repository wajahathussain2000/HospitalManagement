'use client';

import { ProtectedRoute } from '@/components/ProtectedRoute';
import { UserRole } from '@/entities';
import PageComponent from '@/views/PatientEducation/PatientEducationPage';

export default function Page() {
  return (
    <ProtectedRoute allowedRoles={[UserRole.PATIENT, UserRole.DOCTOR, UserRole.NURSE]}>
      <PageComponent />
    </ProtectedRoute>
  );
}
