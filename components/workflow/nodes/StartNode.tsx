'use client';

import { Handle, Position } from 'reactflow';
import { Node as RFNode } from 'reactflow';
import { StartNodeData } from '@/lib/types/workflow';
import { useWorkflow } from '@/lib/hooks/useWorkflow';

interface StartNodeProps {
  data: StartNodeData;
  id: string;
  isConnecting?: boolean;
  selected?: boolean;
}

export function StartNode({ data, id, isConnecting, selected }: StartNodeProps) {
  const { selectNode } = useWorkflow();

  return (
    <div
      className={`px-4 py-3 rounded-lg border-2 bg-green-50 cursor-pointer transition-all ${
        selected ? 'border-green-600 shadow-lg' : 'border-green-300 hover:border-green-400'
      }`}
      onClick={() => selectNode(id)}
    >
      <div className="font-semibold text-sm text-green-900">{data.title}</div>
      <div className="text-xs text-green-700 mt-1">Start Node</div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
