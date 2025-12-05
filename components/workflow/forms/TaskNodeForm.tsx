'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { TaskNodeData } from '@/lib/types/workflow';

interface TaskNodeFormProps {
  data: TaskNodeData;
  onSave: (data: TaskNodeData) => void;
  onCancel: () => void;
}

export function TaskNodeForm({ data, onSave, onCancel }: TaskNodeFormProps) {
  const [formData, setFormData] = useState<TaskNodeData>(data || { title: '' });
  const [customFieldsEntries, setCustomFieldsEntries] = useState<Array<[string, string]>>(
    Object.entries(data?.customFields || {})
  );

  const handleChange = (field: keyof TaskNodeData, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleCustomFieldChange = (index: number, key: string, value: string) => {
    const newEntries = [...customFieldsEntries];
    newEntries[index] = [key, value];
    setCustomFieldsEntries(newEntries);
  };

  const handleAddCustomField = () => {
    setCustomFieldsEntries([...customFieldsEntries, ['', '']]);
  };

  const handleRemoveCustomField = (index: number) => {
    setCustomFieldsEntries(customFieldsEntries.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    const customFields: Record<string, string> = {};
    customFieldsEntries.forEach(([key, value]) => {
      if (key) customFields[key] = value;
    });

    onSave({
      ...formData,
      customFields: Object.keys(customFields).length > 0 ? customFields : undefined,
    });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="title">Title (Required)</Label>
        <Input
          id="title"
          value={formData.title}
          onChange={(e) => handleChange('title', e.target.value)}
          placeholder="e.g., Collect Documents"
          className="mt-2"
          required
        />
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={formData.description || ''}
          onChange={(e) => handleChange('description', e.target.value)}
          placeholder="Describe the task..."
          className="mt-2"
        />
      </div>

      <div>
        <Label htmlFor="assignee">Assignee</Label>
        <Input
          id="assignee"
          value={formData.assignee || ''}
          onChange={(e) => handleChange('assignee', e.target.value)}
          placeholder="e.g., HR Team, john@company.com"
          className="mt-2"
        />
      </div>

      <div>
        <Label htmlFor="dueDate">Due Date</Label>
        <Input
          id="dueDate"
          type="text"
          value={formData.dueDate || ''}
          onChange={(e) => handleChange('dueDate', e.target.value)}
          placeholder="e.g., 2024-12-31 or 5 days"
          className="mt-2"
        />
      </div>

      <div>
        <div className="flex justify-between items-center mb-2">
          <Label>Custom Fields (Optional)</Label>
          <Button
            size="sm"
            variant="outline"
            onClick={handleAddCustomField}
            type="button"
          >
            Add Field
          </Button>
        </div>
        <div className="space-y-2">
          {customFieldsEntries.map((entry, index) => (
            <div key={index} className="flex gap-2">
              <Input
                placeholder="Key"
                value={entry[0]}
                onChange={(e) => handleCustomFieldChange(index, e.target.value, entry[1])}
                className="flex-1"
              />
              <Input
                placeholder="Value"
                value={entry[1]}
                onChange={(e) => handleCustomFieldChange(index, entry[0], e.target.value)}
                className="flex-1"
              />
              <Button
                size="sm"
                variant="destructive"
                onClick={() => handleRemoveCustomField(index)}
                type="button"
              >
                Remove
              </Button>
            </div>
          ))}
        </div>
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
