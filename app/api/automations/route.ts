import { NextResponse } from 'next/server';
import { AutomationAction } from '@/lib/types/workflow';

export async function GET() {
  const automations: AutomationAction[] = [
    {
      id: 'send_email',
      label: 'Send Email',
      params: ['to', 'subject', 'body'],
    },
    {
      id: 'generate_doc',
      label: 'Generate Document',
      params: ['template', 'recipient', 'format'],
    },
    {
      id: 'create_account',
      label: 'Create User Account',
      params: ['email', 'department', 'role'],
    },
    {
      id: 'provision_access',
      label: 'Provision System Access',
      params: ['systems', 'accessLevel', 'expiryDays'],
    },
    {
      id: 'send_slack',
      label: 'Send Slack Notification',
      params: ['channel', 'message', 'notificationType'],
    },
    {
      id: 'create_task',
      label: 'Create Task',
      params: ['assignee', 'title', 'priority'],
    },
  ];

  return NextResponse.json(automations);
}
