'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { 
  Shield, 
  Plus, 
  Edit, 
  Trash2, 
  Users,
  CheckCircle,
  AlertCircle,
  Key,
  Lock
} from 'lucide-react';
import { UserRole } from '@/entities';

interface CustomRole {
  id: string;
  name: string;
  code: string;
  description: string;
  permissions: string[];
  createdAt: string;
  isActive: boolean;
}

export default function RoleManagement() {
  const { toast } = useToast();
  const [customRoles, setCustomRoles] = useState<CustomRole[]>([]);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<CustomRole | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    permissions: [] as string[]
  });

  // Available permissions
  const availablePermissions = [
    'view_dashboard',
    'view_patients',
    'edit_patients',
    'delete_patients',
    'view_appointments',
    'manage_appointments',
    'view_medical_records',
    'manage_medical_records',
    'prescribe_medications',
    'view_lab_results',
    'manage_lab_tests',
    'view_prescriptions',
    'manage_medications',
    'view_billing',
    'manage_billing',
    'view_reports',
    'manage_reports',
    'manage_users',
    'manage_doctors',
    'manage_inventory',
    'manage_pharmacy',
    'manage_finances',
    'manage_hr',
    'manage_radiology',
    'view_analytics',
    'manage_settings',
    'emergency_access'
  ];

  // Load custom roles from localStorage
  useEffect(() => {
    const loadRoles = () => {
      const stored = localStorage.getItem('customRoles');
      if (stored) {
        try {
          setCustomRoles(JSON.parse(stored));
        } catch (error) {
          console.error('Error loading custom roles:', error);
        }
      }
    };
    loadRoles();
  }, []);

  // Save roles to localStorage
  const saveRoles = (roles: CustomRole[]) => {
    localStorage.setItem('customRoles', JSON.stringify(roles));
    setCustomRoles(roles);
  };

  const handleInputChange = (field: string, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePermissionToggle = (permission: string) => {
    setFormData(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permission)
        ? prev.permissions.filter(p => p !== permission)
        : [...prev.permissions, permission]
    }));
  };

  const generateRoleCode = (name: string): string => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '');
  };

  const handleCreate = () => {
    setFormData({
      name: '',
      code: '',
      description: '',
      permissions: []
    });
    setEditingRole(null);
    setIsCreateDialogOpen(true);
  };

  const handleEdit = (role: CustomRole) => {
    setFormData({
      name: role.name,
      code: role.code,
      description: role.description,
      permissions: role.permissions
    });
    setEditingRole(role);
    setIsEditDialogOpen(true);
  };

  const handleDelete = (roleId: string) => {
    if (window.confirm('Are you sure you want to delete this role? Users with this role will need to be reassigned.')) {
      const updated = customRoles.filter(r => r.id !== roleId);
      saveRoles(updated);
      toast({
        title: "Success",
        description: "Role deleted successfully",
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (!formData.name || !formData.code) {
        toast({
          title: "Validation Error",
          description: "Name and code are required",
          variant: "destructive",
        });
        setIsSubmitting(false);
        return;
      }

      // Check if code already exists
      const codeExists = customRoles.some(
        r => r.code.toLowerCase() === formData.code.toLowerCase() && r.id !== editingRole?.id
      );
      
      if (codeExists) {
        toast({
          title: "Error",
          description: "A role with this code already exists",
          variant: "destructive",
        });
        setIsSubmitting(false);
        return;
      }

      if (editingRole) {
        // Update existing role
        const updated = customRoles.map(r =>
          r.id === editingRole.id
            ? {
                ...r,
                name: formData.name,
                code: formData.code.toLowerCase(),
                description: formData.description,
                permissions: formData.permissions
              }
            : r
        );
        saveRoles(updated);
        toast({
          title: "Success",
          description: "Role updated successfully",
        });
        setIsEditDialogOpen(false);
      } else {
        // Create new role
        const newRole: CustomRole = {
          id: `custom_${Date.now()}`,
          name: formData.name,
          code: formData.code.toLowerCase(),
          description: formData.description,
          permissions: formData.permissions,
          createdAt: new Date().toISOString(),
          isActive: true
        };
        saveRoles([...customRoles, newRole]);
        toast({
          title: "Success",
          description: "Role created successfully",
        });
        setIsCreateDialogOpen(false);
      }

      setFormData({
        name: '',
        code: '',
        description: '',
        permissions: []
      });
      setEditingRole(null);
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "An error occurred",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Get all available roles (enum + custom)
  const getAllRoles = () => {
    const enumRoles = Object.values(UserRole).map(role => ({
      value: role,
      label: role.split('_').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
      ).join(' '),
      isCustom: false
    }));

    const customRoleOptions = customRoles.map(role => ({
      value: role.code,
      label: role.name,
      isCustom: true
    }));

    return [...enumRoles, ...customRoleOptions];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Role Management</h1>
          <p className="text-gray-600 mt-1">Create and manage custom user roles with specific permissions</p>
        </div>
        <Button onClick={handleCreate} className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          <span>Add New Role</span>
        </Button>
      </div>

      {/* Info Card */}
      <Card className="bg-secondary border-border">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <h3 className="font-semibold text-blue-900">About Custom Roles</h3>
              <p className="text-sm text-blue-800 mt-1">
                Custom roles allow you to create specialized roles beyond the default system roles. 
                You can assign specific permissions to each custom role. Users can be assigned these 
                custom roles when creating new accounts.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Default Roles Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Default System Roles
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {Object.values(UserRole).map(role => (
              <Badge key={role} variant="outline" className="p-2 justify-center">
                {role.split('_').map(word => 
                  word.charAt(0).toUpperCase() + word.slice(1)
                ).join(' ')}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Custom Roles Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Key className="h-5 w-5" />
            Custom Roles ({customRoles.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {customRoles.length === 0 ? (
            <div className="text-center py-8">
              <Lock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No custom roles created yet</p>
              <p className="text-sm text-gray-500 mt-1">Click "Add New Role" to create your first custom role</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Role Name</TableHead>
                  <TableHead>Code</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Permissions</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {customRoles.map((role) => (
                  <TableRow key={role.id}>
                    <TableCell className="font-medium">{role.name}</TableCell>
                    <TableCell>
                      <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                        {role.code}
                      </code>
                    </TableCell>
                    <TableCell className="max-w-xs truncate">
                      {role.description || '-'}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">
                        {role.permissions.length} permissions
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={role.isActive ? 'default' : 'secondary'}>
                        {role.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(role)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-red-600 hover:text-red-700"
                          onClick={() => handleDelete(role.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Create/Edit Dialog */}
      <Dialog open={isCreateDialogOpen || isEditDialogOpen} onOpenChange={(open) => {
        if (!open) {
          setIsCreateDialogOpen(false);
          setIsEditDialogOpen(false);
          setFormData({
            name: '',
            code: '',
            description: '',
            permissions: []
          });
          setEditingRole(null);
        }
      }}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingRole ? 'Edit Role' : 'Create New Role'}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">Role Name *</Label>
              <Input
                id="name"
                placeholder="e.g., Security Guard, IT Support"
                value={formData.name}
                onChange={(e) => {
                  handleInputChange('name', e.target.value);
                  if (!editingRole) {
                    handleInputChange('code', generateRoleCode(e.target.value));
                  }
                }}
                required
              />
            </div>

            <div>
              <Label htmlFor="code">Role Code *</Label>
              <Input
                id="code"
                placeholder="e.g., security_guard, it_support"
                value={formData.code}
                onChange={(e) => handleInputChange('code', e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, '_'))}
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                Lowercase with underscores (e.g., security_guard)
              </p>
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Describe the role and its responsibilities"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={3}
              />
            </div>

            <div>
              <Label>Permissions</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2 max-h-64 overflow-y-auto p-3 border rounded">
                {availablePermissions.map(permission => (
                  <label key={permission} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.permissions.includes(permission)}
                      onChange={() => handlePermissionToggle(permission)}
                      className="rounded"
                    />
                    <span className="text-sm">{permission.replace(/_/g, ' ')}</span>
                  </label>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Selected: {formData.permissions.length} permissions
              </p>
            </div>

            <div className="flex justify-end space-x-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsCreateDialogOpen(false);
                  setIsEditDialogOpen(false);
                  setFormData({
                    name: '',
                    code: '',
                    description: '',
                    permissions: []
                  });
                  setEditingRole(null);
                }}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Saving...' : editingRole ? 'Update Role' : 'Create Role'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Export utility function to get all roles
export const getAllAvailableRoles = (): Array<{ value: string; label: string; isCustom: boolean }> => {
  const enumRoles = Object.values(UserRole).map(role => ({
    value: role,
    label: role.split('_').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' '),
    isCustom: false
  }));

  const stored = localStorage.getItem('customRoles');
  let customRoles: CustomRole[] = [];
  if (stored) {
    try {
      customRoles = JSON.parse(stored);
    } catch (error) {
      console.error('Error loading custom roles:', error);
    }
  }

  const customRoleOptions = customRoles.map(role => ({
    value: role.code,
    label: role.name,
    isCustom: true
  }));

  return [...enumRoles, ...customRoleOptions];
};


