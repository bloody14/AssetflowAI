import { DashboardMetrics, ChartDataPoint, ActivityItem, AlertItem } from '../types';
import { mockDashboardMetrics, mockUtilizationData, mockCategoryData, mockActivities, mockAlerts } from '../data/dashboard';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const dashboardService = {
  async getMetrics(): Promise<DashboardMetrics> {
    await delay(300);
    return mockDashboardMetrics;
  },

  async getUtilizationData(): Promise<ChartDataPoint[]> {
    await delay(200);
    return mockUtilizationData;
  },

  async getCategoryData(): Promise<ChartDataPoint[]> {
    await delay(200);
    return mockCategoryData;
  },

  async getRecentActivity(): Promise<ActivityItem[]> {
    await delay(250);
    return mockActivities;
  },

  async getAlerts(): Promise<AlertItem[]> {
    await delay(200);
    return mockAlerts;
  },
};
