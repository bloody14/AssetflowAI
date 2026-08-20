import { Transfer } from '../types';
import { mockTransfers } from '../data/transfers';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const transferService = {
  async getTransfers(): Promise<Transfer[]> {
    await delay(300);
    return mockTransfers;
  },

  async getTransferById(id: string): Promise<Transfer | undefined> {
    await delay(200);
    return mockTransfers.find(t => t.id === id);
  },

  async getTransfersByAsset(assetId: string): Promise<Transfer[]> {
    await delay(200);
    return mockTransfers.filter(t => t.assetId === assetId);
  },
};
