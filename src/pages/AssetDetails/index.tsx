import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Edit2, ArrowRightLeft } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { StatusIndicator } from '../../components/ui/StatusIndicator';
import { AssetPreview2D } from '../../components/ui/AssetPreview2D';
import { assetService } from '../../services/assetService';
import { transferService } from '../../services/transferService';
import { Asset, Transfer } from '../../types';

export const AssetDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [asset, setAsset] = useState<Asset | null>(null);
  const [transfers, setTransfers] = useState<Transfer[]>([]);

  useEffect(() => {
    const fetchAssetData = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const fetchedAsset = await assetService.getAssetById(id);
        setAsset(fetchedAsset || null);
        
        if (fetchedAsset) {
          const fetchedTransfers = await transferService.getTransfersByAsset(fetchedAsset.id);
          setTransfers(fetchedTransfers);
        }
      } catch (error) {
        console.error("Failed to fetch asset details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAssetData();
  }, [id]);

  if (loading || !asset) {
    return (
      <div className="font-sans min-h-[600px] flex items-center justify-center animate-pulse">
         <div className="font-mono text-soft-sage text-[12px] uppercase tracking-widest">Loading Asset File...</div>
      </div>
    );
  }

  return (
    <div className="font-sans max-w-[1600px] mx-auto space-y-6 pb-12">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-soft-sage pb-4 gap-4">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/assets')} className="w-10 h-10 flex items-center justify-center bg-white border border-soft-sage hover:bg-paper-mint text-deep-ink transition-colors mt-2">
            <ArrowLeft size={18} />
          </button>
          <div>
            <span className="text-[10px] font-mono tracking-widest text-deep-teal uppercase mb-1 block">
              INVENTORY • {asset.category}
            </span>
            <h1 className="text-2xl font-bold text-deep-ink tracking-tight">
              {asset.name}
            </h1>
          </div>
        </div>
        <div className="flex gap-2">
           <Button variant="secondary" size="sm" className="hidden sm:flex border-soft-sage text-deep-ink bg-white">
             <Edit2 size={14} className="mr-2" /> Edit Record
           </Button>
           <Button variant="primary" size="sm" className="bg-asset-teal text-white border-none hover:bg-forest">
             <ArrowRightLeft size={14} className="mr-2" /> Request Transfer
           </Button>
        </div>
      </div>

      {/* MAIN VISUAL: 60/40 Split */}
      <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
        
        {/* 60% Left: SVG Technical Illustration */}
        <div className="lg:col-span-6 border border-soft-sage bg-white flex flex-col group">
           <div className="px-4 py-3 border-b border-soft-sage bg-paper-mint/50 flex justify-between items-center">
             <h2 className="text-[11px] font-bold text-deep-ink uppercase tracking-widest">Technical Visualization</h2>
             <span className="text-[10px] font-mono text-soft-sage uppercase">System Diagram</span>
           </div>
           <div className="flex-1 h-[400px] lg:h-[500px]">
             <AssetPreview2D category={asset.category} className="w-full h-full" />
           </div>
        </div>

        {/* 40% Right: Technical Specification Sheet */}
        <div className="lg:col-span-4 bg-white border border-soft-sage flex flex-col">
          <div className="px-4 py-3 border-b border-soft-sage bg-deep-ink flex justify-between items-center">
            <h2 className="text-[11px] font-bold text-paper-mint uppercase tracking-widest">Asset Specification</h2>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            <table className="w-full text-left border-collapse">
              <tbody className="divide-y divide-soft-sage/30 text-[13px]">
                <tr className="hover:bg-paper-mint/30 transition-colors">
                  <td className="py-4 px-4 w-1/3 text-[10px] font-mono text-soft-sage uppercase tracking-widest">Status</td>
                  <td className="py-4 px-4"><StatusIndicator status={asset.status} size="sm" /></td>
                </tr>
                <tr className="hover:bg-paper-mint/30 transition-colors">
                  <td className="py-4 px-4 w-1/3 text-[10px] font-mono text-soft-sage uppercase tracking-widest">Asset ID</td>
                  <td className="py-4 px-4 font-mono font-bold text-deep-ink">{asset.assetTag}</td>
                </tr>
                <tr className="hover:bg-paper-mint/30 transition-colors">
                  <td className="py-4 px-4 w-1/3 text-[10px] font-mono text-soft-sage uppercase tracking-widest">Serial</td>
                  <td className="py-4 px-4 font-mono text-deep-ink">{asset.serialNumber || 'N/A'}</td>
                </tr>
                <tr className="hover:bg-paper-mint/30 transition-colors">
                  <td className="py-4 px-4 w-1/3 text-[10px] font-mono text-soft-sage uppercase tracking-widest">Location</td>
                  <td className="py-4 px-4 text-deep-ink font-medium">{asset.location || 'N/A'}</td>
                </tr>
                <tr className="hover:bg-paper-mint/30 transition-colors">
                  <td className="py-4 px-4 w-1/3 text-[10px] font-mono text-soft-sage uppercase tracking-widest">Department</td>
                  <td className="py-4 px-4 text-deep-ink">{asset.department || 'N/A'}</td>
                </tr>
                <tr className="hover:bg-paper-mint/30 transition-colors">
                  <td className="py-4 px-4 w-1/3 text-[10px] font-mono text-soft-sage uppercase tracking-widest">Assignee</td>
                  <td className="py-4 px-4 text-deep-ink">{asset.assignee || 'Unassigned'}</td>
                </tr>
                <tr className="hover:bg-paper-mint/30 transition-colors">
                  <td className="py-4 px-4 w-1/3 text-[10px] font-mono text-soft-sage uppercase tracking-widest">Condition</td>
                  <td className="py-4 px-4">
                    <span className={`font-mono font-bold ${asset.conditionScore && asset.conditionScore > 80 ? 'text-asset-teal' : 'text-deep-ink'}`}>
                      {asset.conditionScore ? `${asset.conditionScore}%` : 'Unknown'}
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-paper-mint/30 transition-colors">
                  <td className="py-4 px-4 w-1/3 text-[10px] font-mono text-soft-sage uppercase tracking-widest">Warranty</td>
                  <td className="py-4 px-4 font-mono text-[12px] text-deep-ink">{asset.warrantyExpiry || 'None'}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* BOTTOM: Lifecycle Workflow */}
      <div className="bg-white border border-soft-sage p-6">
        <h2 className="text-[11px] font-bold text-deep-ink uppercase tracking-widest mb-6">Asset Lifecycle State</h2>
        
        <div className="relative flex items-center justify-between w-full max-w-4xl mx-auto py-8">
          {/* Connecting Line */}
          <div className="absolute left-[10%] right-[10%] h-[1px] bg-soft-sage/30 top-1/2 -translate-y-1/2" />
          <motion.div 
             className="absolute left-[10%] h-[2px] bg-asset-teal top-1/2 -translate-y-1/2 origin-left"
             initial={{ scaleX: 0 }}
             animate={{ scaleX: 0.8 }} /* Hardcoded progression for prototype */
             transition={{ duration: 1, ease: "easeOut" }}
             style={{ right: '10%' }}
          />

          {/* Nodes */}
          {['RECEIVED', 'AVAILABLE', 'ALLOCATED', 'TRANSFERRED', 'CURRENT'].map((state, i) => (
             <div key={state} className="relative flex flex-col items-center gap-3 bg-white px-2">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.2 }}
                  className={`w-4 h-4 rounded-full border-2 ${i < 4 ? 'bg-asset-teal border-asset-teal' : 'bg-white border-soft-sage'} z-10 flex items-center justify-center`}
                >
                   {i < 4 && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                </motion.div>
                <span className={`text-[10px] font-mono tracking-widest uppercase ${i < 4 ? 'text-deep-ink font-bold' : 'text-soft-sage'}`}>
                   {state}
                </span>
             </div>
          ))}
        </div>
      </div>

    </div>
  );
};
