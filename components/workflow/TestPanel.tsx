'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Loader2, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import { useWorkflow } from '@/lib/hooks/useWorkflow';
import { SimulationResult, SimulationStep } from '@/lib/types/workflow';

interface TestPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TestPanel({ isOpen, onClose }: TestPanelProps) {
  const { state } = useWorkflow();
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<SimulationResult | null>(null);

const handleRunSimulation = async () => {
  setIsRunning(true);
  setResult(null);

  try {
    const payload = { nodes: state.nodes, edges: state.edges };

    const response = await fetch('/api/simulate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      cache: 'no-store',
    });

    const data = await response.json();
    setResult(data);
  } catch (err) {
    console.error('Simulation failed:', err);
    setResult({ success: false, steps: [], errors: ['Failed to run simulation'], executionTime: 0 });
  } finally {
    setIsRunning(false);
  }
};



  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold">Workflow Test & Simulation</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            ✕
          </Button>
        </div>

        <ScrollArea className="flex-1 p-6">
          <div className="space-y-6">
            <div>
              <h3 className="font-medium mb-2">Workflow Summary</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-gray-50 p-3 rounded">
                  <div className="text-gray-600">Nodes</div>
                  <div className="text-xl font-semibold">{state.nodes.length}</div>
                </div>
                <div className="bg-gray-50 p-3 rounded">
                  <div className="text-gray-600">Connections</div>
                  <div className="text-xl font-semibold">{state.edges.length}</div>
                </div>
              </div>
            </div>

            {result && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">Simulation Results</h3>
                  <span className="text-sm text-gray-500">
                    {result.executionTime}ms
                  </span>
                </div>

                {result.errors && result.errors.length > 0 && (
                  <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      <div className="font-medium mb-2">Validation Errors:</div>
                      <ul className="list-disc list-inside space-y-1">
                        {result.errors.map((error, i) => (
                          <li key={i} className="text-sm">
                            {error}
                          </li>
                        ))}
                      </ul>
                    </AlertDescription>
                  </Alert>
                )}

                {result.success && (
                  <Alert className="bg-green-50 border-green-200">
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-800">
                      Workflow simulation completed successfully
                    </AlertDescription>
                  </Alert>
                )}

                {result.steps.length > 0 && (
                  <div>
                    <h4 className="font-medium mb-3">Execution Steps</h4>
                    <div className="space-y-2">
                      {result.steps.map((step, index) => (
                        <div
                          key={index}
                          className="bg-gray-50 p-3 rounded-lg border border-gray-200"
                        >
                          <div className="flex items-start justify-between mb-1">
                            <div className="flex items-center gap-2">
                              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold">
                                {index + 1}
                              </span>
                              <span className="font-medium text-sm">
                                {step.nodeTitle}
                              </span>
                            </div>
                            <span className="text-xs px-2 py-1 rounded bg-green-100 text-green-800">
                              {step.status}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 ml-8 mb-1">
                            {step.message}
                          </p>
                          <p className="text-xs text-gray-400 ml-8">
                            {new Date(step.timestamp).toLocaleTimeString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="flex gap-2 p-6 border-t justify-end">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button
            onClick={handleRunSimulation}
            disabled={isRunning || state.nodes.length === 0}
          >
            {isRunning && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isRunning ? 'Running...' : 'Run Simulation'}
          </Button>
        </div>
      </Card>
    </div>
  );
}
