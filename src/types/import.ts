export type ImportStep = 'upload' | 'mapping' | 'validation' | 'review' | 'import';

export interface ImportRecord {
  row: number;
  assetTag: string;
  name: string;
  category: string;
  location: string;
  status: 'valid' | 'duplicate' | 'error';
  errors?: string[];
}

export interface ValidationResult {
  totalRecords: number;
  validRecords: number;
  duplicateRecords: number;
  errorRecords: number;
  records: ImportRecord[];
}

export interface ColumnMapping {
  sourceColumn: string;
  targetField: string;
  matched: boolean;
}
