import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileText, Filter, Search, MoreVertical } from 'lucide-react';
import { pageTransition, fadeIn } from '../../animations/variants';
import { transferService } from '../../services/transferService';
import { Transfer } from '../../types';

export const TransfersPage: React.FC = () => {
  const [transfers, setTransfers] = useState<Transfer[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const data = await transferService.getTransfers();
      setTransfers(data);
      setIsLoading(false);
    };
    loadData();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-industrial-amber';
      case 'approved': return 'bg-asset-blue';
      case 'in-transit': return 'bg-signal-teal animate-pulse';
      case 'completed': return 'bg-signal-teal';
      case 'rejected': return 'bg-alert-red';
      default: return 'bg-text-muted';
    }
  };

  const getStatusLabel = (status: string) => {
    return status.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="p-6 md:p-8 max-w-7xl mx-auto"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary mb-1">Transfers</h1>
          <p className="text-text-secondary text-sm">Manage asset movements across locations.</p>
        </div>
        <button className="bg-text-primary hover:bg-graphite-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors inline-flex items-center w-fit">
          <FileText size={16} className="mr-2" /> New Transfer
        </button>
      </div>

      {/* Metrics Row */}
      <div className="flex flex-wrap gap-8 mb-8 bg-paper p-4 rounded-xl border border-border">
        <div className="flex flex-col">
          <span className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-1">Total</span>
          <span className="text-2xl font-medium text-text-primary">124</span>
        </div>
        <div className="w-px bg-border hidden sm:block" />
        <div className="flex flex-col">
          <span className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-1">Pending</span>
          <span className="text-2xl font-medium text-industrial-amber">12</span>
        </div>
        <div className="w-px bg-border hidden sm:block" />
        <div className="flex flex-col">
          <span className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-1">In Transit</span>
          <span className="text-2xl font-medium text-asset-blue">8</span>
        </div>
        <div className="w-px bg-border hidden sm:block" />
        <div className="flex flex-col">
          <span className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-1">Completed</span>
          <span className="text-2xl font-medium text-signal-teal">104</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6 justify-between">
        <div className="relative w-full sm:w-72">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input 
            type="text" 
            placeholder="Search transfers..." 
            className="w-full bg-white border border-border rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-asset-blue focus:ring-1 focus:ring-asset-blue transition-all"
          />
        </div>
        <button className="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-border rounded-lg text-sm font-medium text-text-secondary hover:bg-offwhite transition-colors">
          <Filter size={16} /> Filter
        </button>
      </div>

      {/* Table */}
      <div className="bg-white border border-border rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-offwhite border-b border-border">
                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">Asset</th>
                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">Route</th>
                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">Requested By</th>
                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">Status</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {isLoading ? (
                <tr><td colSpan={6} className="text-center py-8 text-text-muted">Loading transfers...</td></tr>
              ) : transfers.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-8 text-text-muted">No transfers found</td></tr>
              ) : (
                transfers.map((transfer) => (
                  <motion.tr 
                    key={transfer.id}
                    variants={fadeIn}
                    className="hover:bg-offwhite/50 transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <div className="font-medium text-text-primary">{transfer.assetName}</div>
                      <div className="text-xs text-text-muted mt-0.5">{transfer.assetTag}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center text-sm text-text-secondary">
                        <span className="truncate max-w-[100px]" title={transfer.fromLocation}>{transfer.fromLocation}</span>
                        <ArrowRight size={14} className="mx-2 flex-shrink-0 text-text-muted" />
                        <span className="truncate max-w-[100px]" title={transfer.toLocation}>{transfer.toLocation}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-text-primary">{transfer.requestedBy}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-text-secondary">{transfer.requestDate}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <span className={`w-2 h-2 rounded-full mr-2 ${getStatusColor(transfer.status)}`} />
                        <span className="text-sm font-medium text-text-secondary">{getStatusLabel(transfer.status)}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-text-muted hover:text-text-primary p-1 rounded transition-colors opacity-0 group-hover:opacity-100">
                        <MoreVertical size={18} />
                      </button>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};
