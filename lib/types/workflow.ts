import { Node, Edge } from 'reactflow';

export type NodeType = 'start' | 'task' | 'approval' | 'automatedStep' | 'end';

export interface StartNodeData {
  title: string;
  metadata?: Record<string, string>;
}

export interface TaskNodeData {
  title: string;
  description?: string;
  assignee?: string;
  dueDate?: string;
  customFields?: Record<string, string>;
}

export interface ApprovalNodeData {
  title: string;
  approverRole?: string;
  autoApproveThreshold?: number;
}

export interface AutomatedStepNodeData {
  title: string;
  actionId?: string;
  actionParams?: Record<string, string>;
}

export interface EndNodeData {
  endMessage?: string;
  includeSummary?: boolean;
}

export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedStepNodeData
  | EndNodeData;

export interface WorkflowNode extends Node {
  type: NodeType;
  data: WorkflowNodeData;
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  animated?: boolean;
}

export interface WorkflowGraph {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
}

export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

export interface SimulationRequest {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
}

export interface SimulationStep {
  nodeId: string;
  nodeType: NodeType;
  nodeTitle: string;
  status: 'pending' | 'completed' | 'in_progress' | 'failed';
  message: string;
  timestamp: string;
}

export interface SimulationResult {
  success: boolean;
  steps: SimulationStep[];
  errors?: string[];
  executionTime: number;
}
