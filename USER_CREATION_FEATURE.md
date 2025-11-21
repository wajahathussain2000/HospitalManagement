# User Creation Feature - Admin Functionality

## Overview
Admins can now create new users (doctors, nurses, pharmacists, etc.) directly from the User Management page. The system automatically generates unique IDs and secure passwords for each new user.

## Features

### 1. Add User Functionality
- **Location**: `/admin/users` (User Management page)
- **Access**: Admin and Super Admin only
- **Button**: "Add User" button in the top right

### 2. User Creation Form
The form includes:
- **First Name** (required)
- **Last Name** (required)
- **Email** (required, must be unique)
- **Phone** (required)
- **Role** (required, excludes Admin/Super Admin)
- **Department** (optional)
- **Specialization** (required for doctors only)

### 3. Auto-Generated Credentials
When a user is created, the system automatically generates:
- **User ID**: Format based on role (e.g., `DOC001`, `NUR001`, `PHARM001`)
- **Password**: Secure 12-character password with:
  - Uppercase letters
  - Lowercase letters
  - Numbers
  - Special characters (!@#$%^&*)

### 4. Credentials Display
After successful creation:
- A dialog shows the generated credentials
- Copy buttons for each credential (ID, Email, Password)
- Warning message that credentials won't be shown again
- User is added to the users list immediately

### 5. Login Support
Created users can immediately login with:
- Their email address
- The generated password
- System checks both `createdUsers` and `createdDoctors` in localStorage

## User ID Format

| Role | Prefix | Example |
|------|--------|---------|
| Doctor | `DOC` | `DOC001`, `DOC002` |
| Nurse | `NUR` | `NUR001`, `NUR002` |
| Receptionist | `REC` | `REC001`, `REC002` |
| Lab Technician | `LAB` | `LAB001`, `LAB002` |
| Pharmacist | `PHARM` | `PHARM001`, `PHARM002` |
| Accountant | `ACC` | `ACC001`, `ACC002` |
| HR Manager | `HR` | `HR001`, `HR002` |
| Radiologist | `RAD` | `RAD001`, `RAD002` |
| Patient | `PAT` | `PAT001`, `PAT002` |

## Storage

### Regular Users
Stored in `localStorage` under `createdUsers`:
```json
{
  "email@example.com": {
    "user": { ...userData },
    "password": "generatedPassword"
  }
}
```

### Doctors
Stored in `localStorage` under `createdDoctors`:
```json
{
  "email@example.com": {
    ...doctorData with password
  }
}
```

## Technical Implementation

### AuthContext Changes
- Added `addUser()` function
- Added `NewUserData` interface
- Added `CreatedUser` interface
- Updated login to check created users
- Password generation utility
- User ID generation utility

### UserManagementSimple Changes
- Complete form with state management
- Form validation
- Integration with `addUser()` from AuthContext
- Credentials display dialog
- Copy to clipboard functionality
- Auto-load created users on mount

## Usage Flow

1. Admin navigates to `/admin/users`
2. Clicks "Add User" button
3. Fills in the form:
   - Required fields: First Name, Last Name, Email, Phone, Role
   - Optional: Department
   - If Doctor: Must select Specialization
4. Clicks "Create User"
5. System generates ID and password
6. Credentials dialog appears
7. Admin copies credentials (can share with new user)
8. New user appears in the users table
9. New user can login immediately with provided credentials

## Security Notes

- Passwords are generated securely with random characters
- Passwords are only shown once after creation
- Email uniqueness is enforced
- Admin/Super Admin roles cannot be created through this interface
- All created users are stored in localStorage (for demo purposes)

## Future Enhancements

- Email notification with credentials
- Password reset functionality
- Bulk user import
- User activation/deactivation
- Password expiration policies
- Integration with backend API


