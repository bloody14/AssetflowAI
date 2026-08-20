export type AuditAction = 'transfer' | 'maintenance' | 'allocation' | 'registration' | 'disposal' | 'inspection' | 'modification' | 'policy-change';

export interface AuditEntry {
  id: string;
  action: AuditAction;
  assetId?: string;
  assetTag?: string;
  assetName?: string;
  description: string;
  performedBy: string;
  department: string;
  timestamp: string;
  details: string;
  status: 'completed' | 'pending' | 'failed';
  ipAddress?: string;
}
