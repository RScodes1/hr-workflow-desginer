'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Download, Upload, Plus, Trash2, Play } from 'lucide-react';

import { WorkflowCanvas } from '@/components/workflow/WorkflowCanvas';
import { NodeSidebar } from '@/components/workflow/NodeSidebar';
import { NodeEditForm } from '@/components/workflow/forms/NodeEditForm';
import { TestPanel } from '@/components/workflow/TestPanel';
import { useWorkflow } from '@/lib/hooks/useWorkflow';
import { WorkflowNode } from '@/lib/types/workflow';

export default function WorkflowDesignerPage() {
  const { state, updateNode, selectNode, clearWorkflow } = useWorkflow();
  const [selectedNode, setSelectedNode] = useState<WorkflowNode | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isTestPanelOpen, setIsTestPanelOpen] = useState(false);
  const [showClearDialog, setShowClearDialog] = useState(false);

  const handleNodeDoubleClick = (node: WorkflowNode) => {
    setSelectedNode(node);
    setIsEditOpen(true);
  };

  const handleNodeFormSave = (node: WorkflowNode) => {
    updateNode(node);
    setIsEditOpen(false);
    setSelectedNode(null);
    selectNode(null);
  };

  const handleNodeFormCancel = () => {
    setIsEditOpen(false);
    setSelectedNode(null);
    selectNode(null);
  };

  const handleExportWorkflow = () => {
    const workflow = {
      nodes: state.nodes,
      edges: state.edges,
      exportedAt: new Date().toISOString(),
    };
    const dataStr = JSON.stringify(workflow, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `workflow-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportWorkflow = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const workflow = JSON.parse(content);
        if (workflow.nodes && workflow.edges) {
          // In a real app, use setWorkflow to update
          window.location.reload(); // Simple reload for demo
        }
      } catch (error) {
        console.error('Failed to import workflow:', error);
      }
    };
    reader.readAsText(file);
  };

  const handleClearWorkflow = () => {
    clearWorkflow();
    setShowClearDialog(false);
    selectNode(null);
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-gray-900">
      <div className="bg-gray-800 border-b border-gray-700 p-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">HR Workflow Designer</h1>
          <p className="text-sm text-gray-400">Create and test HR workflows visually</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setIsTestPanelOpen(true)}
            disabled={state.nodes.length === 0}
          >
            <Play className="w-4 h-4 mr-2" />
            Test
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={handleExportWorkflow}
            disabled={state.nodes.length === 0}
          >
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <div className="relative">
            <input
              type="file"
              accept=".json"
              onChange={handleImportWorkflow}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
            <Button size="sm" variant="outline">
              <Upload className="w-4 h-4 mr-2" />
              Import
            </Button>
          </div>
          <Button
            size="sm"
            variant="destructive"
            onClick={() => setShowClearDialog(true)}
            disabled={state.nodes.length === 0}
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Clear
          </Button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        <NodeSidebar />

        <div className="flex-1 flex flex-col">
          <WorkflowCanvas onNodeDoubleClick={handleNodeDoubleClick} />

          {selectedNode && (
            <Sheet open={isEditOpen} onOpenChange={setIsEditOpen}>
              <SheetContent side="right" className="w-96 overflow-y-auto">
                <SheetHeader>
                  <SheetTitle>{selectedNode.type.toUpperCase()} Node Editor</SheetTitle>
                  <SheetDescription>
                    Configure this {selectedNode.type} node
                  </SheetDescription>
                </SheetHeader>
                <div className="mt-6">
                  {selectedNode && (
                    <NodeEditForm
                      node={selectedNode}
                      onSave={handleNodeFormSave}
                      onCancel={handleNodeFormCancel}
                    />
                  )}
                </div>
              </SheetContent>
            </Sheet>
          )}
        </div>
      </div>

      <TestPanel isOpen={isTestPanelOpen} onClose={() => setIsTestPanelOpen(false)} />

      <AlertDialog open={showClearDialog} onOpenChange={setShowClearDialog}>
        <AlertDialogContent>
          <AlertDialogTitle>Clear Workflow</AlertDialogTitle>
          <AlertDialogDescription>
            This will remove all nodes and connections. This action cannot be undone.
          </AlertDialogDescription>
          <div className="flex justify-end gap-2">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleClearWorkflow} className="bg-red-600">
              Clear All
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
