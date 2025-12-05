// app/api/simulate/route.ts

import { NextResponse } from 'next/server';

export interface WorkflowNode {
  id: string;
  type: string;
  data: { [key: string]: any };
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
}

export interface SimulationStep {
  nodeId: string;
  nodeType: string;
  nodeTitle: string;
  status: 'completed';
  message: string;
  timestamp: string;
}

export interface SimulationResult {
  success: boolean;
  steps: SimulationStep[];
  errors: string[];
  executionTime: number;
}

function getNodeMessage(node: WorkflowNode) {
  const type = node.type;
  const data = node.data || {};
  switch (type) {
    case 'start': return `Workflow started: ${data.title || 'Start'}`;
    case 'task': return `Task assigned to ${data.assignee || 'unassigned'}: ${data.title || 'Task'}`;
    case 'approval': return `Approval requested from ${data.approverRole || 'manager'}: ${data.title || 'Approval'}`;
    case 'automatedStep': return `Automated action executed: ${data.title || 'Automated Step'}`;
    case 'end': return `Workflow completed: ${data.endMessage || 'End'}`;
    default: return `Processing node: ${data.title || type}`;
  }
}

function simulateWorkflow(nodes: WorkflowNode[], edges: WorkflowEdge[]): SimulationStep[] {
  const steps: SimulationStep[] = [];
  const visited = new Set<string>();

  const processNode = (nodeId: string) => {
    if (visited.has(nodeId)) return;
    const node = nodes.find(n => n.id === nodeId);
    if (!node) return;
    visited.add(nodeId);

    steps.push({
      nodeId: node.id,
      nodeType: node.type,
      nodeTitle: node.data?.title || node.type,
      status: 'completed',
      message: getNodeMessage(node),
      timestamp: new Date().toISOString(),
    });

    const outgoing = edges.filter(e => e.source === nodeId);
    for (const edge of outgoing) processNode(edge.target);
  };

  const startNode = nodes.find(n => n.type === 'start');
  if (!startNode) throw new Error('No start node found');

  processNode(startNode.id);
  return steps;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const nodes: WorkflowNode[] = body.nodes || [];
    const edges: WorkflowEdge[] = body.edges || [];

    if (!nodes.length) {
      return NextResponse.json(
        { success: false, steps: [], errors: ['No nodes'], executionTime: 0 },
        { status: 400 }
      );
    }

    const startTime = Date.now();
    const steps = simulateWorkflow(nodes, edges);
    const executionTime = Date.now() - startTime;

    return NextResponse.json({ success: true, steps, errors: [], executionTime });
  } catch (error: any) {
    console.error('Simulation error:', error);
    return NextResponse.json(
      {
        success: false,
        steps: [],
        errors: [error.message || 'Unknown error'],
        executionTime: 0,
      },
      { status: 500 }
    );
  }
}
