export type AssetCategory = 'laptop' | 'monitor' | 'server' | 'desk' | 'chair' | 'printer' | 'projector' | 'ups';

export type AssetStatus = 'active' | 'available' | 'allocated' | 'maintenance' | 'retired' | 'disposed';

export type AssetCondition = 'excellent' | 'good' | 'fair' | 'poor' | 'critical';

export interface LifecycleEvent {
  id: string;
  assetId: string;
  event: string;
  description: string;
  performedBy: string;
  date: string;
  status: AssetStatus;
}

export interface MaintenanceRecord {
  id: string;
  assetId: string;
  type: 'preventive' | 'corrective' | 'inspection';
  title: string;
  description: string;
  scheduledDate: string;
  completedDate?: string;
  performedBy?: string;
  cost?: number;
  status: 'scheduled' | 'in-progress' | 'completed' | 'overdue';
  priority: 'low' | 'medium' | 'high' | 'critical';
}

export interface Asset {
  id: string;
  assetTag: string;
  name: string;
  category: AssetCategory;
  brand: string;
  model: string;
  serialNumber: string;
  location: string;
  department: string;
  assignee?: string;
  status: AssetStatus;
  condition: AssetCondition;
  conditionScore: number;
  warrantyExpiry: string;
  purchaseDate: string;
  purchaseCost: number;
  qrToken: string;
  lastInspection?: string;
  lastActivity?: string;
  lifecycleEvents: LifecycleEvent[];
  maintenanceRecords: MaintenanceRecord[];
}
