import { MaintenanceTask, MaintenanceMetrics } from '../types';

export const mockMaintenanceTasks: MaintenanceTask[] = [
  { id: 'mnt-001', assetId: 'asset-001', assetTag: 'LAP-001', assetName: 'Dell Latitude 5420', type: 'preventive', title: 'Battery Health Check', description: 'Annual battery diagnostics and calibration', scheduledDate: '2026-09-15', status: 'scheduled', priority: 'medium', assignedTo: 'Tech Support', cost: 50, riskLevel: 'low' },
  { id: 'mnt-002', assetId: 'asset-003', assetTag: 'LAP-003', assetName: 'Lenovo ThinkPad X1 Carbon', type: 'corrective', title: 'Keyboard Replacement', description: 'Replaced sticky keys', scheduledDate: '2025-02-10', completedDate: '2025-02-12', status: 'completed', priority: 'high', assignedTo: 'Vendor Support', cost: 120, riskLevel: 'medium' },
  { id: 'mnt-003', assetId: 'asset-007', assetTag: 'SRV-001', assetName: 'Dell PowerEdge R740', type: 'preventive', title: 'Firmware Update', description: 'Scheduled BIOS and RAID firmware update', scheduledDate: '2026-09-01', status: 'scheduled', priority: 'medium', assignedTo: 'SysAdmin', riskLevel: 'low' },
  { id: 'mnt-004', assetId: 'asset-008', assetTag: 'SRV-002', assetName: 'HP ProLiant DL380', type: 'corrective', title: 'Fan Module Replacement', description: 'Replace failed cooling fan module 3', scheduledDate: '2026-08-16', status: 'in-progress', priority: 'high', assignedTo: 'Vendor Support', cost: 250, riskLevel: 'high' },
  { id: 'mnt-005', assetId: 'asset-013', assetTag: 'PRN-001', assetName: 'HP LaserJet Enterprise M507', type: 'preventive', title: 'Roller Cleaning', description: 'Clean paper feed rollers', scheduledDate: '2026-09-10', status: 'scheduled', priority: 'low', assignedTo: 'IT Support', riskLevel: 'low' },
  { id: 'mnt-006', assetId: 'asset-014', assetTag: 'PRN-002', assetName: 'Canon imageRUNNER ADVANCE C3530i', type: 'corrective', title: 'Fuser Unit Replacement', description: 'Replace faulty fuser unit causing jams', scheduledDate: '2026-08-20', status: 'scheduled', priority: 'high', assignedTo: 'Vendor Support', cost: 350, riskLevel: 'medium' },
  { id: 'mnt-007', assetId: 'asset-018', assetTag: 'UPS-002', assetName: 'CyberPower PR2200LCDRT2U', type: 'preventive', title: 'Battery Replacement', description: 'Replace SLA battery pack due to low capacity', scheduledDate: '2026-09-05', status: 'scheduled', priority: 'medium', assignedTo: 'IT Support', cost: 400, riskLevel: 'high' },
  { id: 'mnt-008', assetId: 'asset-006', assetTag: 'MON-003', assetName: 'Samsung S34A650', type: 'corrective', title: 'Screen Cleaning and Port Check', description: 'Cleaned and tested HDMI ports', scheduledDate: '2026-08-06', completedDate: '2026-08-06', status: 'completed', priority: 'low', assignedTo: 'Tech Support', cost: 15, riskLevel: 'low' },
  { id: 'mnt-009', assetId: 'asset-015', assetTag: 'PRJ-001', assetName: 'Epson EB-2265U', type: 'corrective', title: 'Lamp Replacement', description: 'Replaced projector lamp after 2000 hours', scheduledDate: '2025-08-10', completedDate: '2025-08-11', status: 'completed', priority: 'high', assignedTo: 'AV Team', cost: 280, riskLevel: 'medium' },
  { id: 'mnt-010', assetId: 'asset-002', assetTag: 'LAP-002', assetName: 'HP EliteBook 840 G8', type: 'preventive', title: 'OS Patching', description: 'Deploy latest security patches', scheduledDate: '2026-08-10', completedDate: '2026-08-11', status: 'completed', priority: 'medium', assignedTo: 'IT Staff', cost: 0, riskLevel: 'low' },
];

export const mockMaintenanceMetrics: MaintenanceMetrics = {
  totalScheduled: 24,
  overdue: 4,
  completedThisMonth: 8,
  upcomingThisWeek: 3,
  totalCostThisMonth: 4250,
  averageResolutionDays: 2.4,
};
