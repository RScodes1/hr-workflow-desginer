'use client';

import { WorkflowNode, WorkflowNodeData } from '@/lib/types/workflow';
import { StartNodeForm } from './StartNodeForm';
import { TaskNodeForm } from './TaskNodeForm';
import { ApprovalNodeForm } from './ApprovalNodeForm';
import { AutomatedStepNodeForm } from './AutomatedStepNodeForm';
import { EndNodeForm } from './EndNodeForm';

interface NodeEditFormProps {
  node: WorkflowNode;
  onSave: (node: WorkflowNode) => void;
  onCancel: () => void;
}

export function NodeEditForm({ node, onSave, onCancel }: NodeEditFormProps) {
  const handleSave = (updatedData: WorkflowNodeData) => {
    onSave({
      ...node,
      data: updatedData,
    });
  };

  switch (node.type) {
    case 'start':
      return (
        <StartNodeForm
          data={node.data as any}
          onSave={handleSave}
          onCancel={onCancel}
        />
      );
    case 'task':
      return (
        <TaskNodeForm
          data={node.data as any}
          onSave={handleSave}
          onCancel={onCancel}
        />
      );
    case 'approval':
      return (
        <ApprovalNodeForm
          data={node.data as any}
          onSave={handleSave}
          onCancel={onCancel}
        />
      );
    case 'automatedStep':
      return (
        <AutomatedStepNodeForm
          data={node.data as any}
          onSave={handleSave}
          onCancel={onCancel}
        />
      );
    case 'end':
      return (
        <EndNodeForm
          data={node.data as any}
          onSave={handleSave}
          onCancel={onCancel}
        />
      );
    default:
      return <div>Unknown node type</div>;
  }
}
