import { ValidationResult, ImportRecord, ColumnMapping } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const importService = {
  async validateFile(): Promise<ValidationResult> {
    await delay(1500);
    const records: ImportRecord[] = [];
    
    // Generate 48 valid records
    for (let i = 1; i <= 48; i++) {
      records.push({
        row: i,
        assetTag: `IMP-${String(i).padStart(3, '0')}`,
        name: `Imported Asset ${i}`,
        category: ['laptop', 'monitor', 'desk', 'chair'][i % 4],
        location: ['Main Office', 'CSE Laboratory', 'Server Room A'][i % 3],
        status: 'valid',
      });
    }
    
    // 2 duplicates
    records[10] = { ...records[10], status: 'duplicate', errors: ['Asset tag IMP-011 already exists in system'] };
    records[25] = { ...records[25], status: 'duplicate', errors: ['Serial number matches existing asset SRV-001'] };
    
    // 1 error
    records[30] = { ...records[30], status: 'error', name: '', errors: ['Missing required field: name'] };
    
    return {
      totalRecords: 51,
      validRecords: 48,
      duplicateRecords: 2,
      errorRecords: 1,
      records,
    };
  },

  async getColumnMappings(): Promise<ColumnMapping[]> {
    await delay(500);
    return [
      { sourceColumn: 'Asset ID', targetField: 'assetTag', matched: true },
      { sourceColumn: 'Device Name', targetField: 'name', matched: true },
      { sourceColumn: 'Type', targetField: 'category', matched: true },
      { sourceColumn: 'Serial', targetField: 'serialNumber', matched: true },
      { sourceColumn: 'Building', targetField: 'location', matched: false },
      { sourceColumn: 'Dept', targetField: 'department', matched: true },
      { sourceColumn: 'User', targetField: 'assignee', matched: false },
      { sourceColumn: 'Status', targetField: 'status', matched: true },
    ];
  },

  async executeImport(): Promise<{ success: boolean; imported: number; failed: number }> {
    await delay(2000);
    return { success: true, imported: 48, failed: 3 };
  },
};
