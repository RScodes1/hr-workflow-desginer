'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useWorkflow } from '@/lib/hooks/useWorkflow';
import { WorkflowNode, NodeType, StartNodeData, TaskNodeData, ApprovalNodeData, AutomatedStepNodeData, EndNodeData } from '@/lib/types/workflow';

const NODE_TEMPLATES: Array<{
  type: NodeType;
  label: string;
  defaultData: any;
  icon: string;
}> = [
  {
    type: 'start',
    label: 'Start',
    defaultData: { title: 'Start' } as StartNodeData,
    icon: '▶',
  },
  {
    type: 'task',
    label: 'Task',
    defaultData: { title: 'New Task' } as TaskNodeData,
    icon: '✓',
  },
  {
    type: 'approval',
    label: 'Approval',
    defaultData: { title: 'Approval' } as ApprovalNodeData,
    icon: '⚖',
  },
  {
    type: 'automatedStep',
    label: 'Automated Step',
    defaultData: { title: 'Automated Action' } as AutomatedStepNodeData,
    icon: '⚙',
  },
  {
    type: 'end',
    label: 'End',
    defaultData: { endMessage: 'Complete' } as EndNodeData,
    icon: '■',
  },
];

export function NodeSidebar() {
  const { addNode, state } = useWorkflow();

  const handleAddNode = (nodeType: NodeType, defaultData: any) => {
    const newNode: WorkflowNode = {
      id: `node-${Date.now()}`,
      type: nodeType,
      data: defaultData,
      position: {
        x: 250 + Math.random() * 100,
        y: 50 + Math.random() * 100,
      },
    };
    addNode(newNode);
  };

  const handleDragStart = (
    event: React.DragEvent<HTMLDivElement>,
    nodeType: NodeType,
    defaultData: any
  ) => {
    const newNode: WorkflowNode = {
      id: `node-${Date.now()}`,
      type: nodeType,
      data: defaultData,
      position: { x: 0, y: 0 },
    };
    event.dataTransfer.setData('application/reactflow', JSON.stringify(newNode));
    event.dataTransfer.effectAllowed = 'move';
  };

  const startNodeExists = state.nodes.some((n) => n.type === 'start');
  const endNodeExists = state.nodes.some((n) => n.type === 'end');

  return (
    <div className="w-64 bg-white border-r border-gray-200 p-4 overflow-y-auto flex flex-col">
      <h3 className="font-semibold text-gray-900 mb-4">Node Types</h3>

      <div className="space-y-2 flex-1">
        {NODE_TEMPLATES.map((template) => {
          const isDisabled =
            (template.type === 'start' && startNodeExists) ||
            (template.type === 'end' && endNodeExists);

          return (
            <div
              key={template.type}
              draggable={!isDisabled}
              onDragStart={(e) => handleDragStart(e, template.type, template.defaultData)}
              className={`p-3 rounded-lg border transition-all cursor-move ${
                isDisabled
                  ? 'bg-gray-100 border-gray-200 opacity-50 cursor-not-allowed'
                  : 'bg-gray-50 border-gray-300 hover:bg-gray-100 hover:border-gray-400'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-sm">{template.icon}</span>
                <span className="text-sm font-medium text-gray-700">
                  {template.label}
                </span>
              </div>
              <Button
                size="sm"
                variant="outline"
                className="w-full text-xs"
                onClick={() => handleAddNode(template.type, template.defaultData)}
                disabled={isDisabled}
              >
                Add
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
