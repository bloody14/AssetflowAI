import { DashboardMetrics, ChartDataPoint, ActivityItem, AlertItem } from '../types';

export const mockDashboardMetrics: DashboardMetrics = {
  totalAssets: 1284,
  activeAssets: 842,
  allocatedAssets: 312,
  attentionRequired: 47,
  maintenanceOverdue: 12,
  warrantiesExpiring: 9,
  idleAssets: 83,
  utilizationRate: 78.4,
};

export const mockUtilizationData: ChartDataPoint[] = [
  { name: 'Jan', value: 68, previous: 64 },
  { name: 'Feb', value: 71, previous: 66 },
  { name: 'Mar', value: 73, previous: 69 },
  { name: 'Apr', value: 76, previous: 71 },
  { name: 'May', value: 74, previous: 75 },
  { name: 'Jun', value: 78, previous: 72 },
  { name: 'Jul', value: 81, previous: 74 },
  { name: 'Aug', value: 78, previous: 77 },
];

export const mockCategoryData: ChartDataPoint[] = [
  { name: 'Laptops', value: 342 },
  { name: 'Monitors', value: 289 },
  { name: 'Servers', value: 87 },
  { name: 'Desks', value: 198 },
  { name: 'Chairs', value: 215 },
  { name: 'Printers', value: 64 },
  { name: 'Projectors', value: 41 },
  { name: 'UPS Units', value: 48 },
];

export const mockActivities: ActivityItem[] = [
  { id: 'act-001', type: 'transfer', description: 'LAP-003 transferred to Finance', timestamp: '2026-08-19T08:30:00Z', performedBy: 'Admin', asset: 'asset-003', assetTag: 'LAP-003' },
  { id: 'act-002', type: 'maintenance', description: 'Maintenance started on SRV-002', timestamp: '2026-08-18T14:15:00Z', performedBy: 'SysAdmin', asset: 'asset-008', assetTag: 'SRV-002' },
  { id: 'act-003', type: 'inspection', description: 'Quarterly audit completed in Server Room A', timestamp: '2026-08-18T11:00:00Z', performedBy: 'Audit Team', asset: 'asset-007', assetTag: 'SRV-001' },
  { id: 'act-004', type: 'registration', description: 'New batch of monitors registered', timestamp: '2026-08-17T16:45:00Z', performedBy: 'Warehouse', asset: 'asset-004', assetTag: 'MON-001' },
  { id: 'act-005', type: 'transfer', description: 'Projector PRJ-001 relocated to Lecture Hall A', timestamp: '2026-08-16T09:20:00Z', performedBy: 'AV Team', asset: 'asset-015', assetTag: 'PRJ-001' },
  { id: 'act-006', type: 'maintenance', description: 'Toner replaced for PRN-001', timestamp: '2026-08-15T13:10:00Z', performedBy: 'Admin Staff', asset: 'asset-013', assetTag: 'PRN-001' },
  { id: 'act-007', type: 'inspection', description: 'Discrepancy resolved for SRV-003', timestamp: '2026-08-14T15:30:00Z', performedBy: 'IT Manager', asset: 'asset-020', assetTag: 'SRV-003' },
  { id: 'act-008', type: 'registration', description: 'Laptop LAP-004 allocated to Emily Park', timestamp: '2026-08-14T10:05:00Z', performedBy: 'IT Staff', asset: 'asset-019', assetTag: 'LAP-004' },
];

export const mockAlerts: AlertItem[] = [
  { id: 'alert-001', type: 'critical', title: 'Maintenance Overdue', description: 'SRV-002 maintenance is 3 days overdue', timestamp: '2026-08-19T09:00:00Z', assetTag: 'SRV-002' },
  { id: 'alert-002', type: 'warning', title: 'Warranty Expiring', description: 'PRN-001 warranty expires in 14 days', timestamp: '2026-08-18T16:00:00Z', assetTag: 'PRN-001' },
  { id: 'alert-003', type: 'info', title: 'Pending Inspections', description: '48 assets pending inspection', timestamp: '2026-08-18T08:00:00Z' },
  { id: 'alert-004', type: 'critical', title: 'Unusual Activity', description: 'Unusual transfer pattern detected for SRV-003', timestamp: '2026-08-17T11:00:00Z', assetTag: 'SRV-003' },
  { id: 'alert-005', type: 'warning', title: 'Condition Alert', description: 'Low condition score (62) on UPS-002', timestamp: '2026-08-16T14:20:00Z', assetTag: 'UPS-002' },
  { id: 'alert-006', type: 'info', title: 'License Renewal', description: 'License renewal due for 15 laptops', timestamp: '2026-08-15T10:00:00Z' },
];
