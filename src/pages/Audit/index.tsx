import React, { useState, useEffect } from 'react';
import { Search, Filter } from 'lucide-react';
import { auditService } from '../../services/auditService';
import { PageHeader } from '../../components/ui/PageHeader';

export const AuditPage: React.FC = () => {
  const [entries, setEntries] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchEntries = async () => {
      const data = await auditService.getEntries();
      setEntries(data);
      setIsLoading(false);
    };
    fetchEntries();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed': return 'text-asset-teal border-asset-teal bg-paper-mint';
      case 'pending': return 'text-amber-700 border-amber-700 bg-amber-50';
      case 'failed': return 'text-red-700 border-red-700 bg-red-50';
      default: return 'text-deep-teal border-soft-sage bg-white';
    }
  };

  return (
    <div className="font-sans max-w-[1600px] mx-auto space-y-6 pb-12">
      
      <PageHeader 
        eyebrow="GOVERNANCE"
        heading="SYSTEM EVENT LEDGER"
        subheading="Immutable chronological record of all operational activity."
        actions={
          <>
            <div className="relative flex-1 sm:w-64">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-soft-sage pointer-events-none" />
              <input 
                type="text" 
                placeholder="Search events..." 
                className="w-full bg-white border border-soft-sage pl-9 pr-4 py-2 text-[12px] font-mono text-deep-ink focus:outline-none focus:border-asset-teal focus:ring-1 focus:ring-asset-teal transition-colors"
              />
            </div>
            <button className="bg-white border border-soft-sage p-2 text-deep-ink hover:bg-paper-mint transition-colors">
              <Filter size={16} />
            </button>
          </>
        }
      />

      {/* Log Table */}
      <div className="bg-white border border-soft-sage flex flex-col">
        <div className="overflow-x-auto max-h-[700px]">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead className="bg-forest text-[10px] uppercase tracking-widest text-soft-sage font-mono sticky top-0 z-10">
              <tr>
                <th className="py-3 px-4 font-normal">Time (UTC)</th>
                <th className="py-3 px-4 font-normal">Actor</th>
                <th className="py-3 px-4 font-normal">Action</th>
                <th className="py-3 px-4 font-normal">Asset Target</th>
                <th className="py-3 px-4 text-right font-normal">Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-soft-sage/30 text-[12px]">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="p-12 text-center text-deep-teal text-[11px] font-mono uppercase tracking-widest animate-pulse">Retrieving secure logs...</td>
                </tr>
              ) : entries.length > 0 ? (
                entries.map((entry, i) => {
                  const time = entry.timestamp.split('T');
                  return (
                    <tr key={entry.id || i} className="hover:bg-paper-mint/20 transition-colors cursor-pointer group">
                      <td className="py-3 px-4">
                        <span className="font-mono text-deep-ink font-bold mr-2">{time[1]?.slice(0,8) || entry.timestamp}</span>
                        <span className="text-[10px] font-mono text-soft-sage">{time[0]}</span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-medium text-deep-ink">{entry.performedBy}</div>
                        <div className="text-[10px] font-mono text-deep-teal">{entry.ipAddress || '192.168.1.1'}</div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-[10px] font-mono font-bold uppercase text-deep-ink tracking-widest">
                          {entry.action}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-[11px] font-mono font-bold text-deep-teal tracking-wider">{entry.assetTag || 'SYS-GLOBAL'}</span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span className={`inline-block px-2 py-0.5 border text-[10px] font-mono font-bold uppercase tracking-widest ${getStatusColor(entry.status)}`}>
                          {entry.status}
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={5} className="p-12 text-center text-soft-sage text-[11px] font-mono uppercase tracking-widest">No audit logs found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
