import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  PackageSearch, Filter, SlidersHorizontal, Grid, List, Download
} from 'lucide-react';
import { assetService } from '../../services/assetService';
import { Asset } from '../../types';
import { SearchBar } from '../../components/ui/SearchBar';
import { Button } from '../../components/ui/Button';
import { StatusIndicator } from '../../components/ui/StatusIndicator';
import { LoadingState } from '../../components/ui/LoadingState';
import { EmptyState } from '../../components/ui/EmptyState';
import { Card } from '../../components/ui/Card';
import { AssetPreview2D } from '../../components/ui/AssetPreview2D';
import { PageHeader } from '../../components/ui/PageHeader';
import { staggerContainer, staggerItem, fadeIn } from '../../animations/variants';

export const AssetsPage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
  const [filters, setFilters] = useState<{search: string; category: any; status: any}>({ search: '', category: 'all', status: 'all' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  useEffect(() => {
    const loadAssets = async () => {
      setLoading(true);
      const data = await assetService.getAssets(filters);
      setAssets(data);
      setCurrentPage(1);
      setLoading(false);
    };
    loadAssets();
  }, [filters]);

  const handleSearch = (val: string) => setFilters(prev => ({ ...prev, search: val }));
  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => setFilters(prev => ({ ...prev, category: e.target.value as any }));
  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => setFilters(prev => ({ ...prev, status: e.target.value as any }));

  const totalPages = Math.ceil(assets.length / itemsPerPage);
  const paginatedAssets = assets.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="font-sans max-w-[1600px] mx-auto space-y-6 pb-12">
      
      <PageHeader 
        eyebrow="INVENTORY"
        heading="ASSET REGISTRY"
        subheading={`Total operational inventory: ${assets.length} items`}
        actions={
          <>
            <Button variant="secondary" size="sm" className="hidden sm:flex border-soft-sage text-deep-ink bg-white">
              <Download size={14} className="mr-2" /> Export
            </Button>
            <Button variant="primary" size="sm" className="bg-forest text-paper-mint hover:bg-deep-teal border-none">
              Register Asset
            </Button>
          </>
        }
      />

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-soft-sage p-3">
        <div className="flex flex-wrap gap-3 flex-1">
          <div className="w-full sm:w-72">
            <SearchBar 
              onChange={handleSearch} 
              placeholder="Search ID, Serial, Name..." 
              value={filters.search || ''}
            />
          </div>
          
          <select 
            className="bg-white border border-soft-sage px-3 py-2 text-[12px] font-mono text-deep-ink focus:outline-none focus:border-asset-teal"
            value={filters.category || 'all'}
            onChange={handleCategoryChange}
          >
            <option value="all">ALL CATEGORIES</option>
            <option value="laptop">LAPTOP</option>
            <option value="monitor">MONITOR</option>
            <option value="server">SERVER</option>
            <option value="desk">DESK</option>
            <option value="chair">CHAIR</option>
          </select>

          <select 
            className="bg-white border border-soft-sage px-3 py-2 text-[12px] font-mono text-deep-ink focus:outline-none focus:border-asset-teal"
            value={filters.status || 'all'}
            onChange={handleStatusChange}
          >
            <option value="all">ALL STATUSES</option>
            <option value="available">AVAILABLE</option>
            <option value="allocated">ALLOCATED</option>
            <option value="maintenance">MAINTENANCE</option>
            <option value="retired">RETIRED</option>
          </select>
        </div>
        
        <div className="flex items-center gap-1 border border-soft-sage bg-paper-mint/30 p-1">
          <button 
            onClick={() => setViewMode('table')}
            className={`p-1.5 ${viewMode === 'table' ? 'bg-white shadow-sm border border-soft-sage text-deep-ink' : 'text-deep-teal hover:text-deep-ink'} transition-colors`}
          >
            <List size={16} />
          </button>
          <button 
            onClick={() => setViewMode('grid')}
            className={`p-1.5 ${viewMode === 'grid' ? 'bg-white shadow-sm border border-soft-sage text-deep-ink' : 'text-deep-teal hover:text-deep-ink'} transition-colors`}
          >
            <Grid size={16} />
          </button>
        </div>
      </div>

      {/* Content */}
      {loading ? (
         <div className="h-[400px] border border-soft-sage bg-white flex items-center justify-center">
            <div className="animate-pulse font-mono text-soft-sage text-[12px] uppercase tracking-widest">Querying Registry...</div>
         </div>
      ) : assets.length === 0 ? (
         <div className="h-[400px] border border-soft-sage bg-white flex flex-col items-center justify-center">
            <PackageSearch size={32} className="text-soft-sage mb-4" />
            <div className="font-mono text-deep-ink text-[12px] uppercase tracking-widest">No Assets Found</div>
         </div>
      ) : (
        <>
          {viewMode === 'table' ? (
            <div className="overflow-x-auto bg-white border border-soft-sage">
              <table className="w-full text-left border-collapse whitespace-nowrap">
                <thead className="bg-forest text-[10px] uppercase tracking-wider text-soft-sage font-mono">
                  <tr>
                    <th className="py-3 px-4 font-normal">Asset</th>
                    <th className="py-3 px-4 font-normal">Category</th>
                    <th className="py-3 px-4 font-normal">Location</th>
                    <th className="py-3 px-4 font-normal">Status</th>
                    <th className="py-3 px-4 font-normal">Condition</th>
                    <th className="py-3 px-4 font-normal">Assignee</th>
                    <th className="py-3 px-4 text-right font-normal">Last Activity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-soft-sage/30 text-[13px]">
                  {paginatedAssets.map((asset) => (
                    <tr 
                      key={asset.id} 
                      onClick={() => navigate(`/assets/${asset.id}`)}
                      className="hover:bg-paper-mint/30 transition-colors cursor-pointer group"
                    >
                      <td className="py-3 px-4">
                        <div className="font-mono font-bold text-deep-ink group-hover:text-asset-teal transition-colors">{asset.assetTag}</div>
                        <div className="text-[11px] text-deep-teal truncate max-w-[150px]">{asset.name}</div>
                      </td>
                      <td className="py-3 px-4 text-deep-ink capitalize">{asset.category}</td>
                      <td className="py-3 px-4 text-deep-teal">{asset.location || '--'}</td>
                      <td className="py-3 px-4">
                        <StatusIndicator status={asset.status} size="sm" />
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-deep-ink">
                        {asset.conditionScore ? `${asset.conditionScore}%` : '--'}
                      </td>
                      <td className="py-3 px-4 text-deep-ink">{asset.assignee || '--'}</td>
                      <td className="py-3 px-4 text-right font-mono text-[10px] text-soft-sage">
                        {asset.lastActivity?.split('T')[0] || '--'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {paginatedAssets.map(asset => (
                <motion.div key={asset.id} variants={staggerItem} onClick={() => navigate(`/assets/${asset.id}`)}>
                  <Card hoverable padding="none" className="h-full flex flex-col">
                    <div className="h-48 border-b border-soft-sage">
                      <AssetPreview2D category={asset.category} className="w-full h-full" />
                    </div>
                    <div className="p-4 flex flex-col flex-grow bg-white">
                      <span className="text-[10px] font-mono tracking-widest text-soft-sage uppercase mb-1">{asset.assetTag}</span>
                      <h3 className="font-bold text-deep-ink text-[14px] mb-3 line-clamp-1 group-hover:text-asset-teal transition-colors">{asset.name}</h3>
                      <div className="flex justify-between items-end mt-auto">
                        <StatusIndicator status={asset.status} size="sm" />
                        <span className="text-[10px] font-mono text-deep-teal uppercase">View Asset →</span>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-between items-center bg-white border border-soft-sage p-3">
              <span className="text-[11px] font-mono text-deep-teal uppercase">
                Showing {((currentPage - 1) * itemsPerPage) + 1}-{Math.min(currentPage * itemsPerPage, assets.length)} of {assets.length}
              </span>
              <div className="flex gap-1">
                <button 
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1 bg-paper-mint/30 border border-soft-sage text-[11px] font-mono text-deep-ink disabled:opacity-50"
                >
                  PREV
                </button>
                <button 
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 bg-paper-mint/30 border border-soft-sage text-[11px] font-mono text-deep-ink disabled:opacity-50"
                >
                  NEXT
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
