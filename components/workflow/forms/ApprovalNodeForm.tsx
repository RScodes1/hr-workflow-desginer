'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ApprovalNodeData } from '@/lib/types/workflow';

interface ApprovalNodeFormProps {
  data: ApprovalNodeData;
  onSave: (data: ApprovalNodeData) => void;
  onCancel: () => void;
}

const APPROVER_ROLES = [
  { value: 'manager', label: 'Manager' },
  { value: 'hrbp', label: 'HR Business Partner' },
  { value: 'director', label: 'Director' },
  { value: 'cfo', label: 'CFO' },
  { value: 'custom', label: 'Custom Role' },
];

export function ApprovalNodeForm({ data, onSave, onCancel }: ApprovalNodeFormProps) {
  const [formData, setFormData] = useState<ApprovalNodeData>(data || { title: '' });
  const [customRole, setCustomRole] = useState(
    !APPROVER_ROLES.some((r) => r.value === data?.approverRole)
      ? data?.approverRole || ''
      : ''
  );

  const handleChange = (field: keyof ApprovalNodeData, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleApproverRoleChange = (value: string) => {
    if (value === 'custom') {
      setFormData({ ...formData, approverRole: customRole || '' });
    } else {
      setFormData({ ...formData, approverRole: value });
      setCustomRole('');
    }
  };

  const handleCustomRoleChange = (value: string) => {
    setCustomRole(value);
    setFormData({ ...formData, approverRole: value });
  };

  const currentRole =
    APPROVER_ROLES.find((r) => r.value === formData.approverRole)?.value || 'custom';

  const handleSave = () => {
    onSave(formData);
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="title">Title (Required)</Label>
        <Input
          id="title"
          value={formData.title}
          onChange={(e) => handleChange('title', e.target.value)}
          placeholder="e.g., Manager Approval"
          className="mt-2"
          required
        />
      </div>

      <div>
        <Label htmlFor="approverRole">Approver Role</Label>
        <div className="flex gap-2 mt-2">
          <Select value={currentRole} onValueChange={handleApproverRoleChange}>
            <SelectTrigger className="flex-1">
              <SelectValue placeholder="Select role" />
            </SelectTrigger>
            <SelectContent>
              {APPROVER_ROLES.map((role) => (
                <SelectItem key={role.value} value={role.value}>
                  {role.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {currentRole === 'custom' && (
          <Input
            value={customRole}
            onChange={(e) => handleCustomRoleChange(e.target.value)}
            placeholder="Enter custom role"
            className="mt-2"
          />
        )}
      </div>

      <div>
        <Label htmlFor="autoApproveThreshold">Auto-Approve Threshold</Label>
        <Input
          id="autoApproveThreshold"
          type="number"
          value={formData.autoApproveThreshold || ''}
          onChange={(e) =>
            handleChange('autoApproveThreshold', e.target.value ? parseInt(e.target.value) : undefined)
          }
          placeholder="e.g., 100 (days)"
          className="mt-2"
        />
      </div>

      <div className="flex gap-2 justify-end pt-4">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button onClick={handleSave} disabled={!formData.title}>
          Save
        </Button>
      </div>
    </div>
  );
}
