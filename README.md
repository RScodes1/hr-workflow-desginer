# HR Workflow Designer Module

A modern, fully-functional HR Workflow Designer built with React, Next.js, TypeScript, and React Flow. Enables HR admins to visually create, configure, and test complex workflows such as onboarding, leave approval, and document verification.

## Table of Contents

- [Features](#features)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Usage](#usage)
- [Design Decisions](#design-decisions)
- [API Documentation](#api-documentation)
- [Future Enhancements](#future-enhancements)

## Features

### Workflow Canvas
- **Drag-and-drop canvas** using React Flow for visual workflow design
- **5 node types**:
  - **Start Node**: Workflow entry point with metadata support
  - **Task Node**: Human tasks with assignees, due dates, and custom fields
  - **Approval Node**: Multi-role approval with auto-approve thresholds
  - **Automated Step Node**: System-triggered actions (email, document generation, etc.)
  - **End Node**: Workflow completion with optional summary reporting

### Node Configuration
- **Dynamic forms** that change based on node type
- **Real-time form validation**
- **Customizable fields** (metadata, custom task fields)
- **Mock API integration** for action selection

### Workflow Management
- **Export workflows** as JSON for backup/sharing
- **Import workflows** from JSON files
- **Clear workspace** with confirmation dialog
- **Visual feedback** for selected nodes

### Testing & Validation
- **Workflow simulation panel** for step-by-step execution testing
- **Automatic validation**:
  - Ensures Start node exists (and is unique)
  - Ensures End node exists
  - Validates all nodes are connected
  - Detects cycles and orphaned nodes
- **Execution timeline** showing simulated workflow progression

## Architecture

### Core Principles

1. **Separation of Concerns**: Clear boundaries between canvas logic, node logic, forms, and API
2. **Reusability**: Custom hooks, context-based state, component composition
3. **Type Safety**: Full TypeScript throughout with strict typing
4. **Scalability**: Modular form system that scales to new node types
5. **State Management**: React Context + useReducer for centralized workflow state

### State Management Flow

```
WorkflowContext (Redux-like reducer)
    ├── Nodes array (WorkflowNode[])
    ├── Edges array (WorkflowEdge[])
    └── Selected node ID (string | null)
        ↓
    useWorkflow() hook
        ├── addNode(node)
        ├── updateNode(node)
        ├── deleteNode(nodeId)
        ├── addEdge(edge)
        ├── deleteEdge(edgeId)
        └── selectNode(nodeId)
```

### Component Hierarchy

```
WorkflowDesignerPage
├── WorkflowCanvas (React Flow container)
│   ├── StartNode
│   ├── TaskNode
│   ├── ApprovalNode
│   ├── AutomatedStepNode
│   └── EndNode
├── NodeSidebar (node palette)
├── NodeEditForm (dispatches to type-specific forms)
│   ├── StartNodeForm
│   ├── TaskNodeForm
│   ├── ApprovalNodeForm
│   ├── AutomatedStepNodeForm
│   └── EndNodeForm
└── TestPanel (simulation & validation)
```

## Project Structure

```
app/
├── page.tsx                          # Landing page (redirects to designer)
├── workflow-designer/
│   └── page.tsx                      # Main workflow designer page
├── api/
│   ├── automations/
│   │   └── route.ts                  # Mock GET /api/automations
│   └── simulate/
│       └── route.ts                  # Mock POST /api/simulate
└── layout.tsx                        # Root layout with WorkflowProvider

components/
└── workflow/
    ├── WorkflowCanvas.tsx            # Main React Flow canvas
    ├── NodeSidebar.tsx               # Node palette with drag-and-drop
    ├── TestPanel.tsx                 # Simulation & validation panel
    ├── nodes/
    │   ├── StartNode.tsx
    │   ├── TaskNode.tsx
    │   ├── ApprovalNode.tsx
    │   ├── AutomatedStepNode.tsx
    │   ├── EndNode.tsx
    │   └── index.ts
    └── forms/
        ├── NodeEditForm.tsx          # Dispatcher to type-specific forms
        ├── StartNodeForm.tsx
        ├── TaskNodeForm.tsx
        ├── ApprovalNodeForm.tsx
        ├── AutomatedStepNodeForm.tsx
        ├── EndNodeForm.tsx
        └── index.ts

lib/
├── types/
│   └── workflow.ts                   # Core type definitions
├── context/
│   └── WorkflowContext.tsx           # Redux-like state management
└── hooks/
    └── useWorkflow.ts                # Hook to access workflow context
```

## Tech Stack

- **Frontend Framework**: Next.js 13.5 (React 18)
- **Workflow Canvas**: React Flow 11.x
- **UI Components**: shadcn/ui (built on Radix UI)
- **State Management**: React Context API + useReducer
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 16+ (recommended 18+)
- npm or yarn

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Navigate to `http://localhost:3000` - automatically redirects to `/workflow-designer`

### Production Build

```bash
npm run build
npm run start
```

## Usage

### Creating a Workflow

1. **Add Start Node**: Click "Add" on Start node in sidebar
2. **Add Workflow Steps**:
   - Drag nodes from sidebar onto canvas OR
   - Click "Add" button to place at default position
3. **Configure Nodes**: Double-click any node to edit its configuration
4. **Connect Nodes**: Drag from output handle (right) to input handle (left)
5. **Test Workflow**: Click "Test" button to simulate execution

### Node Configuration Examples

#### Start Node
- `Start Title`: "New Hire Onboarding"
- `Metadata`: Custom key-value pairs (e.g., `department: HR`, `company: ACME`)

#### Task Node
- `Title`: "Collect ID Documents"
- `Assignee`: "HR Team"
- `Due Date`: "2024-12-31 or 5 days"
- `Custom Fields`: Additional workflow-specific data

#### Approval Node
- `Title`: "Manager Approval"
- `Approver Role`: Select from Manager, HRBP, Director, or custom
- `Auto-Approve Threshold`: Days after which auto-approval triggers

#### Automated Step
- `Title`: "Send Welcome Email"
- `Action`: Select from available automations (Send Email, Generate Document, etc.)
- `Parameters`: Populate based on selected action

#### End Node
- `End Message`: "Onboarding Complete"
- `Include Summary`: Toggle to add summary report generation

### Testing Workflows

1. Click **"Test"** button in top toolbar
2. Review workflow summary (node count, connections)
3. Click **"Run Simulation"** to execute
4. Review execution steps and validation results

### Export/Import

- **Export**: Click "Export" to download workflow as JSON
- **Import**: Click "Import" and select a previously exported workflow file

## Design Decisions

### 1. **Context API + useReducer for State Management**

**Why**: Avoided external state libraries (Redux, Zustand) to minimize dependencies. React Context with useReducer provides:
- Centralized state updates
- Predictable state transitions
- No prop drilling
- Easy to test in isolation

### 2. **Separate Form Components per Node Type**

**Why**:
- Each node type has distinct fields (Task has `assignee`, Approval has `approverRole`)
- Makes forms easier to extend for new node types
- Cleaner separation of concerns than a monolithic form
- Type safety through specific interfaces

### 3. **MockAPI Routes vs. External API**

**Why**: Used Next.js API routes (`/api/automations`, `/api/simulate`) instead of external mocks:
- Simplicity - no external service dependencies
- Realism - demonstrates actual API integration patterns
- Easy to replace with real backend later

### 4. **localStorage NOT Used**

**Why**: Kept workflows in-memory (state only) to match "no persistence required" spec. This:
- Simplifies testing and demos
- Avoids stale data issues
- Still allows export/import for persistence if needed

### 5. **React Flow for Canvas**

**Why**:
- Industry standard for workflow visualization
- Provides handles, connections, drag-and-drop out of box
- Active maintenance and community

### 6. **Validation in Simulation**

**Why**: Deferred validation to simulation phase rather than real-time to:
- Allow free form editing
- Batch validation errors
- Provide clear execution report

## API Documentation

### GET `/api/automations`

Returns list of available automated actions.

**Response**:
```json
[
  {
    "id": "send_email",
    "label": "Send Email",
    "params": ["to", "subject", "body"]
  },
  {
    "id": "generate_doc",
    "label": "Generate Document",
    "params": ["template", "recipient", "format"]
  },
  {
    "id": "create_account",
    "label": "Create User Account",
    "params": ["email", "department", "role"]
  },
  {
    "id": "provision_access",
    "label": "Provision System Access",
    "params": ["systems", "accessLevel", "expiryDays"]
  },
  {
    "id": "send_slack",
    "label": "Send Slack Notification",
    "params": ["channel", "message", "notificationType"]
  },
  {
    "id": "create_task",
    "label": "Create Task",
    "params": ["assignee", "title", "priority"]
  }
]
```

### POST `/api/simulate`

Validates and simulates workflow execution.

**Request Body**:
```json
{
  "nodes": [
    {
      "id": "node-1",
      "type": "start",
      "data": { "title": "Start Onboarding" },
      "position": { "x": 0, "y": 0 }
    },
    {
      "id": "node-2",
      "type": "task",
      "data": { "title": "Collect Documents", "assignee": "HR" },
      "position": { "x": 250, "y": 0 }
    }
  ],
  "edges": [
    {
      "id": "edge-1",
      "source": "node-1",
      "target": "node-2"
    }
  ]
}
```

**Response (Success)**:
```json
{
  "success": true,
  "steps": [
    {
      "nodeId": "node-1",
      "nodeType": "start",
      "nodeTitle": "Start Onboarding",
      "status": "completed",
      "message": "Workflow started: Start Onboarding",
      "timestamp": "2024-01-15T10:30:00.000Z"
    },
    {
      "nodeId": "node-2",
      "nodeType": "task",
      "nodeTitle": "Collect Documents",
      "status": "completed",
      "message": "Task assigned to HR: Collect Documents",
      "timestamp": "2024-01-15T10:30:01.000Z"
    }
  ],
  "errors": [],
  "executionTime": 15
}
```

**Response (Validation Error)**:
```json
{
  "success": false,
  "steps": [],
  "errors": [
    "Workflow must have exactly one Start node",
    "Workflow must have at least one End node"
  ],
  "executionTime": 0
}
```

## Type System

### Core Types

```typescript
type NodeType = 'start' | 'task' | 'approval' | 'automatedStep' | 'end';

interface WorkflowNode extends Node {
  type: NodeType;
  data: WorkflowNodeData;
}

interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  animated?: boolean;
}

interface SimulationResult {
  success: boolean;
  steps: SimulationStep[];
  errors?: string[];
  executionTime: number;
}
```

## Assumptions

1. **No User Authentication**: Application assumes single admin user
2. **No Database Persistence**: Workflows exist only during session (export/import for persistence)
3. **Mock Automations**: Automated step actions are simulated, not actually executed
4. **Single Workflow at a Time**: Canvas shows one workflow (no multi-tab support)
5. **Linear Flow Logic**: Workflows modeled as directed acyclic graphs (DAGs)
6. **No Complex Branching**: Current version doesn't support conditional logic or splits/joins

## Future Enhancements

1. **Database Integration**: Save workflows to PostgreSQL via Supabase
2. **User Authentication**: Multi-tenant support with user roles
3. **Advanced Features**:
   - Conditional branches (if/else logic)
   - Parallel flows (splits/joins)
   - Loop support
   - Variable mapping between steps
4. **Collaborative Editing**: Real-time collaboration on workflows
5. **Workflow Execution**: Actually trigger configured automations
6. **Audit Logging**: Track workflow creation and changes
7. **Templates Library**: Pre-built workflow templates
8. **Performance**: Virtual scrolling for massive workflows
9. **Analytics**: Workflow execution metrics and reports
10. **Version Control**: Workflow versioning and rollback

## Performance Considerations

- **React Flow**: Handles ~1000 nodes smoothly
- **Form Validation**: Real-time validation on input
- **Simulation**: Synchronous execution for <1000 nodes; consider async for larger workflows
- **Memory**: State stored entirely in memory; consider pagination for very large workflows

## Testing

Current version includes mock APIs and test panel. To extend with unit tests:

```bash
npm run test
```

Test files should be colocated with components using `.test.ts` or `.test.tsx` suffix.

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## License

MIT

## Author

Built as a comprehensive HR Workflow Designer prototype demonstrating modern React architecture, state management, and component composition patterns.
