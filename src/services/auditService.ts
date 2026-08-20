import { AuditEntry, AuditAction } from '../types';
import { mockAuditEntries } from '../data/audit';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const auditService = {
  async getEntries(filters?: { action?: AuditAction; assetTag?: string }): Promise<AuditEntry[]> {
    await delay(300);
    let entries = [...mockAuditEntries];
    if (filters?.action) {
      entries = entries.filter(e => e.action === filters.action);
    }
    if (filters?.assetTag) {
      entries = entries.filter(e => e.assetTag === filters.assetTag);
    }
    return entries;
  },
};
