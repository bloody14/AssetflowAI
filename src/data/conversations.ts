import { Conversation } from '../types';

export const mockConversations: Conversation[] = [
  {
    id: 'conv-001',
    title: 'Asset Location Query',
    createdAt: '2026-08-19T10:30:00Z',
    messages: [
      {
        id: 'msg-001',
        role: 'user',
        content: 'Where is LAP-001?',
        timestamp: '2026-08-19T10:30:00Z',
      },
      {
        id: 'msg-002',
        role: 'assistant',
        content: 'LAP-001 (Dell Latitude 5420) is currently assigned to Dr. Sarah Chen in the CSE Laboratory, Computer Science Department. The asset was last inspected on July 20, 2026, and is in good condition with a condition score of 85%.',
        timestamp: '2026-08-19T10:30:05Z',
        sources: [
          { id: 'src-001', type: 'database', title: 'Asset Registry', confidence: 0.98 },
        ],
      },
      {
        id: 'msg-003',
        role: 'user',
        content: 'What approval is required to transfer LAP-001 to AI Lab?',
        timestamp: '2026-08-19T10:31:00Z',
      },
      {
        id: 'msg-004',
        role: 'assistant',
        content: 'Transferring LAP-001 from CSE Laboratory to AI Lab requires manager-level approval. Since this is a cross-department transfer (Computer Science → AI Research), the department head of the originating department must approve the request. The estimated processing time is 2-3 business days.',
        timestamp: '2026-08-19T10:31:08Z',
        sources: [
          { id: 'src-002', type: 'policy', title: 'Transfer Policy', section: 'Section 4.2 — Cross-Department Transfers', confidence: 0.95 },
          { id: 'src-003', type: 'database', title: 'Asset Registry', confidence: 0.98 },
        ],
        actionPreview: {
          id: 'act-001',
          type: 'transfer',
          assetTag: 'LAP-001',
          assetName: 'Dell Latitude 5420',
          from: 'CSE Laboratory',
          to: 'AI Lab',
          policyCheck: 'pass',
          permissionCheck: 'pass',
          requiresApproval: true,
          approver: 'Department Head, Computer Science',
        },
      },
    ],
  },
  {
    id: 'conv-002',
    title: 'Server Maintenance Issue',
    createdAt: '2026-08-19T11:15:00Z',
    messages: [
      {
        id: 'msg-005',
        role: 'user',
        content: 'What is the current status of SRV-002?',
        timestamp: '2026-08-19T11:15:00Z',
      },
      {
        id: 'msg-006',
        role: 'assistant',
        content: 'SRV-002 (HP ProLiant DL380) is currently offline and in "maintenance" status. A fan failure was detected on August 14, 2026. A repair task is in-progress by Vendor Support to replace the cooling fan module 3. This maintenance is currently 3 days overdue based on its original schedule.',
        timestamp: '2026-08-19T11:15:10Z',
        sources: [
          { id: 'src-004', type: 'database', title: 'Maintenance Logs', confidence: 0.99 },
        ],
      },
      {
        id: 'msg-007',
        role: 'user',
        content: 'Can you expedite the repair ticket?',
        timestamp: '2026-08-19T11:16:00Z',
      },
      {
        id: 'msg-008',
        role: 'assistant',
        content: 'I have prepared an escalation request for the vendor regarding the overdue maintenance on SRV-002. Please review and confirm to send it.',
        timestamp: '2026-08-19T11:16:15Z',
        actionPreview: {
          id: 'act-002',
          type: 'maintenance',
          assetTag: 'SRV-002',
          assetName: 'HP ProLiant DL380',
          policyCheck: 'pass',
          permissionCheck: 'pass',
          requiresApproval: true,
        },
      }
    ]
  }
];
