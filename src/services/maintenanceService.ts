import { MaintenanceTask, MaintenanceMetrics } from '../types';
import { mockMaintenanceTasks, mockMaintenanceMetrics } from '../data/maintenance';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const maintenanceService = {
  async getTasks(): Promise<MaintenanceTask[]> {
    await delay(300);
    return mockMaintenanceTasks;
  },

  async getMetrics(): Promise<MaintenanceMetrics> {
    await delay(200);
    return mockMaintenanceMetrics;
  },

  async getTasksByAsset(assetId: string): Promise<MaintenanceTask[]> {
    await delay(200);
    return mockMaintenanceTasks.filter(t => t.assetId === assetId);
  },
};
