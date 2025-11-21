# Login Credentials Reference - EXACT VALUES

## ⚠️ IMPORTANT: These are the EXACT credentials (case-sensitive, no spaces)

### Admin Users

| Role | Email | Password | Role Constant |
|------|-------|----------|---------------|
| **Super Admin** | `admin@hospital.com` | `admin123` | `UserRole.ADMIN` |
| **Hospital Admin** | `superadmin@hospital.com` | `superadmin123` | `UserRole.SUPER_ADMIN` |

### Doctors (All use same password)

| Role | Email | Password | Role Constant |
|------|-------|----------|---------------|
| **Cardiologist** | `cardio@hospital.com` | `password123` | `UserRole.DOCTOR` |
| **Neurologist** | `neuro@hospital.com` | `password123` | `UserRole.DOCTOR` |
| **Orthopedic Surgeon** | `ortho@hospital.com` | `password123` | `UserRole.DOCTOR` |
| **Pediatrician** | `pediatric@hospital.com` | `password123` | `UserRole.DOCTOR` |
| **Emergency Doctor** | `emergency@hospital.com` | `password123` | `UserRole.DOCTOR` |

### Staff (All use same password)

| Role | Email | Password | Role Constant |
|------|-------|----------|---------------|
| **Nurse** | `nurse@hospital.com` | `password123` | `UserRole.NURSE` |
| **Pharmacist** | `pharmacy@hospital.com` | `password123` | `UserRole.PHARMACIST` |
| **Lab Technician** | `lab@hospital.com` | `password123` | `UserRole.LAB_TECHNICIAN` |
| **Receptionist** | `reception@hospital.com` | `password123` | `UserRole.RECEPTIONIST` |
| **Radiologist** | `radiology@hospital.com` | `password123` | `UserRole.RADIOLOGIST` |
| **Accountant** | `accounting@hospital.com` | `password123` | `UserRole.ACCOUNTANT` |

### Patient

| Role | Email | Password | Role Constant |
|------|-------|----------|---------------|
| **Patient** | `patient@hospital.com` | `password123` | `UserRole.PATIENT` |

## Verification Checklist

✅ **Email Format**: Must be exact match (case-sensitive)
✅ **Password**: Must be exact match (case-sensitive)
✅ **No Spaces**: Credentials are trimmed automatically
✅ **Role Assignment**: Each email maps to correct role

## Debugging

If login fails, check browser console for:
1. Email being used
2. Password length comparison
3. Character codes (to detect hidden characters)
4. Available users list
5. Password match result

## Files to Check

- `src/pages/Login.tsx` - Login form credentials
- `src/contexts/AuthContext.tsx` - Authentication logic
- `src/pages/dashboard/RoleBasedDashboard.tsx` - Role routing

