'use client';

import { Handle, Position } from 'reactflow';
import { AutomatedStepNodeData } from '@/lib/types/workflow';
import { useWorkflow } from '@/lib/hooks/useWorkflow';

interface AutomatedStepNodeProps {
  data: AutomatedStepNodeData;
  id: string;
  isConnecting?: boolean;
  selected?: boolean;
}

export function AutomatedStepNode({
  data,
  id,
  isConnecting,
  selected,
}: AutomatedStepNodeProps) {
  const { selectNode } = useWorkflow();

  return (
    <div
      className={`px-4 py-3 rounded-lg border-2 bg-purple-50 cursor-pointer transition-all min-w-[200px] ${
        selected ? 'border-purple-600 shadow-lg' : 'border-purple-300 hover:border-purple-400'
      }`}
      onClick={() => selectNode(id)}
    >
      <div className="font-semibold text-sm text-purple-900">{data.title}</div>
      {data.actionId && (
        <div className="text-xs text-purple-700 mt-1">Action: {data.actionId}</div>
      )}
      <div className="text-xs text-purple-600 mt-2">Automated Step</div>
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
