'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { StartNodeData } from '@/lib/types/workflow';

interface StartNodeFormProps {
  data: StartNodeData;
  onSave: (data: StartNodeData) => void;
  onCancel: () => void;
}

export function StartNodeForm({ data, onSave, onCancel }: StartNodeFormProps) {
  const [formData, setFormData] = useState<StartNodeData>(data || { title: '' });
  const [metadataEntries, setMetadataEntries] = useState<Array<[string, string]>>(
    Object.entries(data?.metadata || {})
  );

  const handleTitleChange = (value: string) => {
    setFormData({ ...formData, title: value });
  };

  const handleMetadataChange = (index: number, key: string, value: string) => {
    const newEntries = [...metadataEntries];
    newEntries[index] = [key, value];
    setMetadataEntries(newEntries);
  };

  const handleAddMetadata = () => {
    setMetadataEntries([...metadataEntries, ['', '']]);
  };

  const handleRemoveMetadata = (index: number) => {
    setMetadataEntries(metadataEntries.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    const metadata: Record<string, string> = {};
    metadataEntries.forEach(([key, value]) => {
      if (key) metadata[key] = value;
    });

    onSave({
      ...formData,
      metadata: Object.keys(metadata).length > 0 ? metadata : undefined,
    });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="title">Start Title</Label>
        <Input
          id="title"
          value={formData.title}
          onChange={(e) => handleTitleChange(e.target.value)}
          placeholder="e.g., New Hire Onboarding"
          className="mt-2"
        />
      </div>

      <div>
        <div className="flex justify-between items-center mb-2">
          <Label>Metadata (Optional)</Label>
          <Button
            size="sm"
            variant="outline"
            onClick={handleAddMetadata}
            type="button"
          >
            Add Field
          </Button>
        </div>
        <div className="space-y-2">
          {metadataEntries.map((entry, index) => (
            <div key={index} className="flex gap-2">
              <Input
                placeholder="Key"
                value={entry[0]}
                onChange={(e) => handleMetadataChange(index, e.target.value, entry[1])}
                className="flex-1"
              />
              <Input
                placeholder="Value"
                value={entry[1]}
                onChange={(e) => handleMetadataChange(index, entry[0], e.target.value)}
                className="flex-1"
              />
              <Button
                size="sm"
                variant="destructive"
                onClick={() => handleRemoveMetadata(index)}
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
        <Button onClick={handleSave}>Save</Button>
      </div>
    </div>
  );
}
