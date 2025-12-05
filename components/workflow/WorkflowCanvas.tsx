'use client';

import { useCallback } from 'react';
import ReactFlow, {
  Node,
  Edge,
  Connection,
  Background,
  Controls,
  MiniMap,
} from 'reactflow';
import 'reactflow/dist/style.css';

import { StartNode, TaskNode, ApprovalNode, AutomatedStepNode, EndNode } from './nodes';
import { useWorkflow } from '@/lib/hooks/useWorkflow';
import { WorkflowNode, WorkflowEdge } from '@/lib/types/workflow';

const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automatedStep: AutomatedStepNode,
  end: EndNode,
};

interface WorkflowCanvasProps {
  onNodeDoubleClick?: (node: WorkflowNode) => void;
}

export function WorkflowCanvas({ onNodeDoubleClick }: WorkflowCanvasProps) {
  const { state, updateNode, addNode, addEdge: addEdgeToContext, selectNode } = useWorkflow();

  // Connect nodes
  const onConnect = useCallback(
    (connection: Connection) => {
      if (!connection.source || !connection.target) return;
      const newEdge: WorkflowEdge = {
        id: `edge-${Date.now()}`,
        source: connection.source,
        target: connection.target,
        animated: true,
      };
      addEdgeToContext(newEdge);
    },
    [addEdgeToContext]
  );

  // Node click / double-click
  const onNodeClick = useCallback(
    (_: any, node: Node) => {
      selectNode(node.id);
    },
    [selectNode]
  );

  const onNodeDoubleClickHandler = useCallback(
    (_: any, node: Node) => {
      const workflowNode = state.nodes.find((n) => n.id === node.id);
      if (workflowNode && onNodeDoubleClick) {
        onNodeDoubleClick(workflowNode);
      }
    },
    [state.nodes, onNodeDoubleClick]
  );

  // Update node positions safely
  const onNodesChangeHandler = useCallback(
    (changes: any) => {
      changes.forEach((change: any) => {
        if (change.type === 'position') {
          const node = state.nodes.find((n) => n.id === change.id);
          if (node && change.position) {
            updateNode({ ...node, position: change.position });
          }
        }
      });
    },
    [state.nodes, updateNode]
  );

  // Drag & Drop support
 const onDrop = useCallback(
  (event: React.DragEvent) => {
    event.preventDefault();
    const data = event.dataTransfer.getData('application/reactflow');
    if (!data) return;

    const newNode: WorkflowNode = JSON.parse(data);

    // compute position relative to canvas
    const bounds = event.currentTarget.getBoundingClientRect();
    const position = {
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
    };

    // ensure node has an id and position
    if (!newNode.id) newNode.id = `node-${Date.now()}`;
    newNode.position = position;

    // ✅ Add node to context (not edges)
    addNode(newNode);
  },
  [addNode] // make sure useWorkflow's addNode is used
);


  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  return (
    <div className="w-full h-full bg-gray-50">
      <ReactFlow
        nodes={state.nodes}
        edges={state.edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChangeHandler}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onNodeDoubleClick={onNodeDoubleClickHandler}
        onDrop={onDrop}
        onDragOver={onDragOver}
        fitView
      >
        <Background />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  );
}
