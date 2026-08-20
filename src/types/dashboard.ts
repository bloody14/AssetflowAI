export interface DashboardMetrics {
  totalAssets: number;
  activeAssets: number;
  allocatedAssets: number;
  attentionRequired: number;
  maintenanceOverdue: number;
  warrantiesExpiring: number;
  idleAssets: number;
  utilizationRate: number;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  previous?: number;
}

export interface ActivityItem {
  id: string;
  type: 'transfer' | 'maintenance' | 'allocation' | 'inspection' | 'registration';
  description: string;
  asset: string;
  assetTag: string;
  performedBy: string;
  timestamp: string;
}

export interface AlertItem {
  id: string;
  type: 'warning' | 'critical' | 'info';
  title: string;
  description: string;
  assetTag?: string;
  timestamp: string;
}
