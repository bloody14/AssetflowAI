export type SourceType = 'database' | 'policy' | 'manual' | 'analytics';

export interface RAGSource {
  id: string;
  type: SourceType;
  title: string;
  section?: string;
  confidence: number;
}

export interface ActionPreview {
  id: string;
  type: 'transfer' | 'maintenance' | 'allocation';
  assetTag: string;
  assetName: string;
  from?: string;
  to?: string;
  policyCheck: 'pass' | 'fail' | 'warning';
  permissionCheck: 'pass' | 'fail' | 'warning';
  requiresApproval: boolean;
  approver?: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  sources?: RAGSource[];
  actionPreview?: ActionPreview;
  isProcessing?: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: string;
}
