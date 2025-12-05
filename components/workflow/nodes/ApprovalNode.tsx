'use client';

import { Handle, Position } from 'reactflow';
import { ApprovalNodeData } from '@/lib/types/workflow';
import { useWorkflow } from '@/lib/hooks/useWorkflow';

interface ApprovalNodeProps {
  data: ApprovalNodeData;
  id: string;
  isConnecting?: boolean;
  selected?: boolean;
}

export function ApprovalNode({ data, id, isConnecting, selected }: ApprovalNodeProps) {
  const { selectNode } = useWorkflow();

  return (
    <div
      className={`px-4 py-3 rounded-lg border-2 bg-amber-50 cursor-pointer transition-all min-w-[200px] ${
        selected ? 'border-amber-600 shadow-lg' : 'border-amber-300 hover:border-amber-400'
      }`}
      onClick={() => selectNode(id)}
    >
      <div className="font-semibold text-sm text-amber-900">{data.title}</div>
      {data.approverRole && (
        <div className="text-xs text-amber-700 mt-1">Role: {data.approverRole}</div>
      )}
      <div className="text-xs text-amber-600 mt-2">Approval Node</div>
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
