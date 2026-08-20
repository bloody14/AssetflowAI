export type RiskLevel = 'low' | 'medium' | 'high' | 'critical';

export interface MaintenanceTask {
  id: string;
  assetId: string;
  assetTag: string;
  assetName: string;
  type: 'preventive' | 'corrective' | 'inspection';
  title: string;
  description: string;
  scheduledDate: string;
  completedDate?: string;
  assignedTo: string;
  status: 'scheduled' | 'in-progress' | 'completed' | 'overdue';
  priority: 'low' | 'medium' | 'high' | 'critical';
  cost?: number;
  riskLevel: RiskLevel;
}

export interface MaintenanceMetrics {
  totalScheduled: number;
  overdue: number;
  completedThisMonth: number;
  upcomingThisWeek: number;
  totalCostThisMonth: number;
  averageResolutionDays: number;
}
