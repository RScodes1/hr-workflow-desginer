'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { EndNodeData } from '@/lib/types/workflow';

interface EndNodeFormProps {
  data: EndNodeData;
  onSave: (data: EndNodeData) => void;
  onCancel: () => void;
}

export function EndNodeForm({ data, onSave, onCancel }: EndNodeFormProps) {
  const [formData, setFormData] = useState<EndNodeData>(data || {});

  const handleChange = (field: keyof EndNodeData, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSave = () => {
    onSave(formData);
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="endMessage">End Message</Label>
        <Input
          id="endMessage"
          value={formData.endMessage || ''}
          onChange={(e) => handleChange('endMessage', e.target.value)}
          placeholder="e.g., Onboarding Complete"
          className="mt-2"
        />
      </div>

      <div className="flex items-center gap-2">
        <Checkbox
          id="includeSummary"
          checked={formData.includeSummary || false}
          onCheckedChange={(checked) => handleChange('includeSummary', checked)}
        />
        <Label htmlFor="includeSummary" className="cursor-pointer">
          Include Summary Report
        </Label>
      </div>

      <div className="flex gap-2 justify-end pt-4">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button onClick={handleSave}>Save</Button>
      </div>
    </div>
  );
}
