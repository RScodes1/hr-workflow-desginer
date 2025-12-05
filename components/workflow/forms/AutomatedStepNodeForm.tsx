'use client';

import { useState, useEffect } from 'react';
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
import { AutomatedStepNodeData, AutomationAction } from '@/lib/types/workflow';

interface AutomatedStepNodeFormProps {
  data: AutomatedStepNodeData;
  onSave: (data: AutomatedStepNodeData) => void;
  onCancel: () => void;
}

export function AutomatedStepNodeForm({
  data,
  onSave,
  onCancel,
}: AutomatedStepNodeFormProps) {
  const [formData, setFormData] = useState<AutomatedStepNodeData>(data || { title: '' });
  const [automations, setAutomations] = useState<AutomationAction[]>([]);
  const [selectedAction, setSelectedAction] = useState<AutomationAction | null>(null);
  const [paramValues, setParamValues] = useState<Record<string, string>>(
    data?.actionParams || {}
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAutomations = async () => {
      try {
        const response = await fetch('/api/automations');
        const data = await response.json();
        setAutomations(data);

        if (formData.actionId) {
          const action = data.find((a: AutomationAction) => a.id === formData.actionId);
          if (action) setSelectedAction(action);
        }
      } catch (error) {
        console.error('Failed to fetch automations:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAutomations();
  }, [formData.actionId]);

  const handleChange = (field: keyof AutomatedStepNodeData, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleActionChange = (actionId: string) => {
    const action = automations.find((a) => a.id === actionId);
    setSelectedAction(action || null);
    setFormData({ ...formData, actionId });
    setParamValues({});
  };

  const handleParamChange = (param: string, value: string) => {
    setParamValues({ ...paramValues, [param]: value });
  };

  const handleSave = () => {
    onSave({
      ...formData,
      actionParams: Object.keys(paramValues).length > 0 ? paramValues : undefined,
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
          placeholder="e.g., Send Welcome Email"
          className="mt-2"
          required
        />
      </div>

      <div>
        <Label htmlFor="actionId">Automated Action</Label>
        {loading ? (
          <div className="mt-2 text-sm text-gray-500">Loading actions...</div>
        ) : (
          <Select value={formData.actionId || ''} onValueChange={handleActionChange}>
            <SelectTrigger className="mt-2">
              <SelectValue placeholder="Select an action" />
            </SelectTrigger>
            <SelectContent>
              {automations.map((action) => (
                <SelectItem key={action.id} value={action.id}>
                  {action.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>

      {selectedAction && (
        <div>
          <Label>Action Parameters</Label>
          <div className="space-y-2 mt-2">
            {selectedAction.params.map((param) => (
              <div key={param}>
                <label className="text-sm text-gray-600">{param}</label>
                <Input
                  value={paramValues[param] || ''}
                  onChange={(e) => handleParamChange(param, e.target.value)}
                  placeholder={`Enter ${param}`}
                  className="mt-1"
                />
              </div>
            ))}
          </div>
        </div>
      )}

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
