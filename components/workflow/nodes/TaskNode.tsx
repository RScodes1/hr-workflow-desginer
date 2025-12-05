'use client';

import { Handle, Position } from 'reactflow';
import { TaskNodeData } from '@/lib/types/workflow';
import { useWorkflow } from '@/lib/hooks/useWorkflow';

interface TaskNodeProps {
  data: TaskNodeData;
  id: string;
  isConnecting?: boolean;
  selected?: boolean;
}

export function TaskNode({ data, id, isConnecting, selected }: TaskNodeProps) {
  const { selectNode } = useWorkflow();

  return (
    <div
      className={`px-4 py-3 rounded-lg border-2 bg-blue-50 cursor-pointer transition-all min-w-[200px] ${
        selected ? 'border-blue-600 shadow-lg' : 'border-blue-300 hover:border-blue-400'
      }`}
      onClick={() => selectNode(id)}
    >
      <div className="font-semibold text-sm text-blue-900">{data.title}</div>
      {data.assignee && <div className="text-xs text-blue-700 mt-1">Assignee: {data.assignee}</div>}
      <div className="text-xs text-blue-600 mt-2">Task Node</div>
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
