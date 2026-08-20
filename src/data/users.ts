import { User, Notification } from '../types';

export const mockCurrentUser: User = {
  id: 'user-001',
  name: 'Alex Martinez',
  email: 'alex.martinez@assetflow.io',
  role: 'admin',
  department: 'IT Operations',
};

export const mockNotifications: Notification[] = [
  { id: 'notif-001', type: 'warning', title: 'Maintenance Overdue', message: 'SRV-002 maintenance is 3 days overdue', timestamp: '2026-08-19T09:00:00Z', read: false, actionUrl: '/maintenance' },
  { id: 'notif-002', type: 'info', title: 'Transfer Completed', message: 'LAP-003 successfully transferred to Finance', timestamp: '2026-08-19T08:30:00Z', read: false, actionUrl: '/transfers' },
  { id: 'notif-003', type: 'warning', title: 'Warranty Expiring', message: 'PRN-001 warranty expires in 14 days', timestamp: '2026-08-18T16:00:00Z', read: true },
  { id: 'notif-004', type: 'success', title: 'Import Complete', message: '48 assets imported successfully', timestamp: '2026-08-18T14:00:00Z', read: true },
  { id: 'notif-005', type: 'error', title: 'Anomaly Detected', message: 'Unusual transfer pattern detected for SRV-003', timestamp: '2026-08-18T11:00:00Z', read: true, actionUrl: '/audit' },
];
