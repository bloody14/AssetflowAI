import React from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';

export interface Column<T> {
  key: keyof T | string;
  label: string;
  sortable?: boolean;
  width?: string;
  render?: (row: T) => React.ReactNode;
}

interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  onSort?: (key: string) => void;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  onRowClick?: (row: T) => void;
}

export function Table<T extends Record<string, any>>({
  columns,
  data,
  onSort,
  sortBy,
  sortOrder,
  onRowClick
}: TableProps<T>) {
  return (
    <div className="w-full overflow-x-auto bg-[#FAF9F6] border border-[#E0DDD6] rounded">
      <table className="w-full text-left text-sm text-[#181A1C]">
        <thead className="bg-[#F3F1EC] border-b border-[#E0DDD6] sticky top-0 z-10">
          <tr>
            {columns.map((col) => (
              <th
                key={String(col.key)}
                className={`py-3 px-4 font-medium text-[#666A70] ${col.width || ''}`}
              >
                {col.sortable ? (
                  <button
                    onClick={() => onSort?.(String(col.key))}
                    className="flex items-center gap-1.5 hover:text-[#181A1C] transition-colors focus:outline-none"
                  >
                    {col.label}
                    {sortBy === col.key ? (
                      sortOrder === 'asc' ? <ArrowUp className="w-3.5 h-3.5" /> : <ArrowDown className="w-3.5 h-3.5" />
                    ) : (
                      <ArrowUpDown className="w-3.5 h-3.5 text-[#92969C]" />
                    )}
                  </button>
                ) : (
                  col.label
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              onClick={() => onRowClick?.(row)}
              className={`border-b border-[#E0DDD6] last:border-0 hover:bg-[#F3F1EC] transition-colors ${
                onRowClick ? 'cursor-pointer' : ''
              }`}
            >
              {columns.map((col) => (
                <td key={String(col.key)} className="py-2.5 px-4 text-[#181A1C]">
                  {col.render ? col.render(row) : row[col.key as keyof T]}
                </td>
              ))}
            </tr>
          ))}
          {data.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="py-8 text-center text-[#666A70]">
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
