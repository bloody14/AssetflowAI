import { Asset, AssetCategory, AssetStatus } from '../types';
import { mockAssets } from '../data/assets';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export interface AssetFilters {
  search?: string;
  category?: AssetCategory | 'all';
  status?: AssetStatus | 'all';
  location?: string;
  sortBy?: 'name' | 'assetTag' | 'category' | 'status' | 'lastActivity';
  sortOrder?: 'asc' | 'desc';
}

export const assetService = {
  async getAssets(filters?: AssetFilters): Promise<Asset[]> {
    await delay(300);
    let assets = [...mockAssets];
    
    if (filters?.search) {
      const s = filters.search.toLowerCase();
      assets = assets.filter(a =>
        a.name.toLowerCase().includes(s) ||
        a.assetTag.toLowerCase().includes(s) ||
        a.serialNumber.toLowerCase().includes(s) ||
        a.location.toLowerCase().includes(s) ||
        (a.assignee && a.assignee.toLowerCase().includes(s))
      );
    }
    
    if (filters?.category && filters.category !== 'all') {
      assets = assets.filter(a => a.category === filters.category);
    }
    
    if (filters?.status && filters.status !== 'all') {
      assets = assets.filter(a => a.status === filters.status);
    }
    
    if (filters?.location) {
      assets = assets.filter(a => a.location === filters.location);
    }
    
    if (filters?.sortBy) {
      assets.sort((a, b) => {
        const aVal = a[filters.sortBy!] || '';
        const bVal = b[filters.sortBy!] || '';
        const cmp = String(aVal).localeCompare(String(bVal));
        return filters.sortOrder === 'desc' ? -cmp : cmp;
      });
    }
    
    return assets;
  },

  async getAssetById(id: string): Promise<Asset | undefined> {
    await delay(0);
    return mockAssets.find(a => a.id === id);
  },

  async getAssetByTag(tag: string): Promise<Asset | undefined> {
    await delay(0);
    return mockAssets.find(a => a.assetTag === tag);
  },

  async getLocations(): Promise<string[]> {
    await delay(100);
    return [...new Set(mockAssets.map(a => a.location))];
  },
};
