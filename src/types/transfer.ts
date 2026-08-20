export type TransferStatus = 'pending' | 'approved' | 'in-transit' | 'completed' | 'rejected';

export interface Transfer {
  id: string;
  assetId: string;
  assetTag: string;
  assetName: string;
  fromLocation: string;
  toLocation: string;
  fromDepartment: string;
  toDepartment: string;
  requestedBy: string;
  approvedBy?: string;
  requestDate: string;
  completedDate?: string;
  status: TransferStatus;
  reason: string;
  policyCheck: boolean;
  permissionCheck: boolean;
  requiresApproval: boolean;
}
