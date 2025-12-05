'use client';

import { Handle, Position } from 'reactflow';
import { EndNodeData } from '@/lib/types/workflow';
import { useWorkflow } from '@/lib/hooks/useWorkflow';

interface EndNodeProps {
  data: EndNodeData;
  id: string;
  isConnecting?: boolean;
  selected?: boolean;
}

export function EndNode({ data, id, isConnecting, selected }: EndNodeProps) {
  const { selectNode } = useWorkflow();

  return (
    <div
      className={`px-4 py-3 rounded-lg border-2 bg-red-50 cursor-pointer transition-all ${
        selected ? 'border-red-600 shadow-lg' : 'border-red-300 hover:border-red-400'
      }`}
      onClick={() => selectNode(id)}
    >
      <div className="font-semibold text-sm text-red-900">{data.endMessage || 'End'}</div>
      <div className="text-xs text-red-700 mt-1">End Node</div>
      {data.includeSummary && (
        <div className="text-xs text-red-600 mt-1">Includes summary</div>
      )}
      <Handle type="target" position={Position.Left} />
    </div>
  );
}
