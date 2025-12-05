'use client';

import React, { createContext, useReducer, useCallback } from 'react';
import { WorkflowNode, WorkflowEdge } from '../types/workflow';

interface WorkflowState {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  selectedNodeId: string | null;
}

type WorkflowAction =
  | { type: 'ADD_NODE'; payload: WorkflowNode }
  | { type: 'UPDATE_NODE'; payload: WorkflowNode }
  | { type: 'DELETE_NODE'; payload: string }
  | { type: 'ADD_EDGE'; payload: WorkflowEdge }
  | { type: 'DELETE_EDGE'; payload: string }
  | { type: 'SET_SELECTED_NODE'; payload: string | null }
  | { type: 'SET_WORKFLOW'; payload: { nodes: WorkflowNode[]; edges: WorkflowEdge[] } }
  | { type: 'CLEAR_WORKFLOW' };

const initialState: WorkflowState = {
  nodes: [],
  edges: [],
  selectedNodeId: null,
};

function workflowReducer(state: WorkflowState, action: WorkflowAction): WorkflowState {
  switch (action.type) {
    case 'ADD_NODE':
      return {
        ...state,
        nodes: [...state.nodes, action.payload],
      };
    case 'UPDATE_NODE':
      return {
        ...state,
        nodes: state.nodes.map((node) =>
          node.id === action.payload.id ? action.payload : node
        ),
      };
    case 'DELETE_NODE': {
      const nodeId = action.payload;
      return {
        ...state,
        nodes: state.nodes.filter((node) => node.id !== nodeId),
        edges: state.edges.filter(
          (edge) => edge.source !== nodeId && edge.target !== nodeId
        ),
        selectedNodeId: state.selectedNodeId === nodeId ? null : state.selectedNodeId,
      };
    }
    case 'ADD_EDGE':
      return {
        ...state,
        edges: [...state.edges, action.payload],
      };
    case 'DELETE_EDGE':
      return {
        ...state,
        edges: state.edges.filter((edge) => edge.id !== action.payload),
      };
    case 'SET_SELECTED_NODE':
      return {
        ...state,
        selectedNodeId: action.payload,
      };
    case 'SET_WORKFLOW':
      return {
        ...state,
        nodes: action.payload.nodes,
        edges: action.payload.edges,
      };
    case 'CLEAR_WORKFLOW':
      return {
        ...state,
        nodes: [],
        edges: [],
        selectedNodeId: null,
      };
    default:
      return state;
  }
}

export interface WorkflowContextType {
  state: WorkflowState;
  dispatch: React.Dispatch<WorkflowAction>;
  addNode: (node: WorkflowNode) => void;
  updateNode: (node: WorkflowNode) => void;
  deleteNode: (nodeId: string) => void;
  addEdge: (edge: WorkflowEdge) => void;
  deleteEdge: (edgeId: string) => void;
  selectNode: (nodeId: string | null) => void;
  setWorkflow: (nodes: WorkflowNode[], edges: WorkflowEdge[]) => void;
  clearWorkflow: () => void;
}

export const WorkflowContext = createContext<WorkflowContextType | undefined>(undefined);

interface WorkflowProviderProps {
  children: React.ReactNode;
}

export function WorkflowProvider({ children }: WorkflowProviderProps) {
  const [state, dispatch] = useReducer(workflowReducer, initialState);

  const addNode = useCallback((node: WorkflowNode) => {
    dispatch({ type: 'ADD_NODE', payload: node });
  }, []);

  const updateNode = useCallback((node: WorkflowNode) => {
    dispatch({ type: 'UPDATE_NODE', payload: node });
  }, []);

  const deleteNode = useCallback((nodeId: string) => {
    dispatch({ type: 'DELETE_NODE', payload: nodeId });
  }, []);

  const addEdge = useCallback((edge: WorkflowEdge) => {
    dispatch({ type: 'ADD_EDGE', payload: edge });
  }, []);

  const deleteEdge = useCallback((edgeId: string) => {
    dispatch({ type: 'DELETE_EDGE', payload: edgeId });
  }, []);

  const selectNode = useCallback((nodeId: string | null) => {
    dispatch({ type: 'SET_SELECTED_NODE', payload: nodeId });
  }, []);

  const setWorkflow = useCallback((nodes: WorkflowNode[], edges: WorkflowEdge[]) => {
    dispatch({ type: 'SET_WORKFLOW', payload: { nodes, edges } });
  }, []);

  const clearWorkflow = useCallback(() => {
    dispatch({ type: 'CLEAR_WORKFLOW' });
  }, []);

  const value: WorkflowContextType = {
    state,
    dispatch,
    addNode,
    updateNode,
    deleteNode,
    addEdge,
    deleteEdge,
    selectNode,
    setWorkflow,
    clearWorkflow,
  };

  return (
    <WorkflowContext.Provider value={value}>{children}</WorkflowContext.Provider>
  );
}
