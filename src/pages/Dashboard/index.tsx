import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell 
} from 'recharts';
import { 
  AlertTriangle, Wrench, Clock, ArrowLeftRight, ClipboardCheck, Plus, Terminal
} from 'lucide-react';
import { dashboardService } from '../../services/dashboardService';
import { DashboardMetrics, ChartDataPoint, ActivityItem, AlertItem } from '../../types';
import { PageHeader } from '../../components/ui/PageHeader';
import { motion } from 'framer-motion';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const [categoryData, setCategoryData] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [metricsData, chartDataRes, activitiesData, alertsData, categoryDataRes] = await Promise.all([
          dashboardService.getMetrics().catch(() => null),
          dashboardService.getUtilizationData().catch(() => []),
          dashboardService.getRecentActivity().catch(() => []),
          dashboardService.getAlerts().catch(() => []),
          dashboardService.getCategoryData().catch(() => [])
        ]);
        
        setMetrics(metricsData);
        setChartData(chartDataRes);
        setActivities(activitiesData);
        setAlerts(alertsData);
        setCategoryData(categoryDataRes);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen font-sans animate-pulse">
         <div className="h-[400px] bg-white border border-soft-sage mb-6" />
      </div>
    );
  }

  return (
    <div className="font-sans max-w-[1600px] mx-auto space-y-6 pb-12">
      
      <PageHeader 
        eyebrow="OVERVIEW"
        heading="ASSET OPERATIONS"
        subheading={`${metrics?.activeAssets || 1284} assets under management`}
      />
      
      {/* INLINE STATE SUMMARY */}
      <div className="bg-white border border-soft-sage px-6 py-4 flex flex-wrap gap-8 items-center divide-x divide-soft-sage/30">
        <div className="flex flex-col pr-8">
          <span className="text-[10px] font-mono text-soft-sage uppercase tracking-widest mb-1">ACTIVE</span>
          <span className="text-2xl font-mono font-bold text-deep-ink">{metrics?.activeAssets || 842}</span>
        </div>
        <div className="flex flex-col px-8">
          <span className="text-[10px] font-mono text-soft-sage uppercase tracking-widest mb-1">ALLOCATED</span>
          <span className="text-2xl font-mono font-bold text-deep-teal">312</span>
        </div>
        <div className="flex flex-col px-8">
          <span className="text-[10px] font-mono text-amber-700 uppercase tracking-widest mb-1">MAINTENANCE</span>
          <span className="text-2xl font-mono font-bold text-amber-700">{metrics?.maintenanceOverdue || 48}</span>
        </div>
        <div className="flex flex-col pl-8">
          <span className="text-[10px] font-mono text-asset-teal uppercase tracking-widest mb-1">ATTENTION</span>
          <span className="text-2xl font-mono font-bold text-asset-teal">{metrics?.attentionRequired || 12}</span>
        </div>
      </div>

      {/* MID ROW: 70/30 SPLIT */}
      <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
        
        {/* LEFT: MAIN VISUAL ANCHOR (Asset Flow) */}
        <div className="lg:col-span-7 bg-white border border-soft-sage flex flex-col min-h-[400px] relative overflow-hidden">
          <div className="px-4 py-3 border-b border-soft-sage bg-paper-mint/50 flex justify-between items-center z-10 relative">
             <h2 className="text-[11px] font-bold text-deep-ink uppercase tracking-widest">ASSET FLOW</h2>
             <span className="text-[10px] font-mono text-soft-sage uppercase">Where are our assets in the lifecycle?</span>
          </div>
          
          <div className="flex-1 p-8 flex flex-col justify-center items-center relative z-10">
            <div className="w-full max-w-4xl flex items-center justify-between">
               
               {/* AVAILABLE */}
               <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex flex-col items-center">
                 <div className="w-24 h-24 rounded-full border-2 border-forest flex items-center justify-center bg-paper-mint relative">
                    <span className="text-xl font-mono font-bold text-deep-ink">842</span>
                 </div>
                 <span className="text-[10px] font-mono text-deep-teal uppercase tracking-widest mt-3 font-bold">AVAILABLE</span>
               </motion.div>

               <div className="flex-1 h-[2px] bg-soft-sage/30 mx-4 relative overflow-hidden">
                 <motion.div className="absolute inset-y-0 left-0 bg-asset-teal w-1/2" animate={{ x: ['-100%', '200%'] }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }} />
               </div>

               {/* ALLOCATED */}
               <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex flex-col items-center">
                 <div className="w-24 h-24 rounded-full border-2 border-asset-teal flex items-center justify-center bg-white relative">
                    <span className="text-xl font-mono font-bold text-asset-teal">312</span>
                 </div>
                 <span className="text-[10px] font-mono text-deep-teal uppercase tracking-widest mt-3 font-bold">ALLOCATED</span>
               </motion.div>

               <div className="flex-1 h-[2px] bg-soft-sage/30 mx-4 relative overflow-hidden">
                 <motion.div className="absolute inset-y-0 left-0 bg-asset-teal w-1/2" animate={{ x: ['-100%', '200%'] }} transition={{ repeat: Infinity, duration: 2, ease: "linear", delay: 0.5 }} />
               </div>

               {/* MAINTENANCE */}
               <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex flex-col items-center">
                 <div className="w-24 h-24 rounded-full border-2 border-amber-600 flex items-center justify-center bg-amber-50 relative">
                    <span className="text-xl font-mono font-bold text-amber-700">48</span>
                 </div>
                 <span className="text-[10px] font-mono text-amber-700 uppercase tracking-widest mt-3 font-bold">MAINTENANCE</span>
               </motion.div>

            </div>
            
            {/* Return loop line */}
            <div className="w-full max-w-4xl mt-12 border-t-2 border-dashed border-soft-sage/50 pt-2 text-center text-[10px] font-mono text-soft-sage uppercase">
              ← Return to Available Inventory ←
            </div>

          </div>
        </div>

        {/* RIGHT: ATTENTION QUEUE */}
        <div className="lg:col-span-3 bg-white border border-soft-sage flex flex-col h-[400px]">
           <div className="px-4 py-3 border-b border-soft-sage bg-deep-ink flex justify-between items-center shrink-0">
             <h2 className="text-[11px] font-bold text-paper-mint uppercase tracking-widest">ATTENTION QUEUE</h2>
             <span className="text-[10px] font-mono text-soft-sage uppercase">Action required</span>
           </div>
           <div className="divide-y divide-soft-sage/30 overflow-y-auto flex-1">
              {alerts.slice(0, 5).map(alert => (
                 <div key={alert.id} className="p-4 hover:bg-paper-mint/20 transition-colors group">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-[12px] font-bold text-deep-ink group-hover:text-asset-teal transition-colors">{alert.title}</span>
                      <span className={`text-[9px] font-mono border px-1.5 py-0.5 uppercase font-bold
                        ${alert.type === 'critical' ? 'text-red-700 border-red-700 bg-red-50' : 'text-amber-700 border-amber-700 bg-amber-50'}
                      `}>
                        {alert.type}
                      </span>
                    </div>
                    <div className="text-[11px] text-deep-teal mb-2 line-clamp-2">{alert.description}</div>
                    <div className="flex justify-between items-center text-[10px] font-mono text-soft-sage">
                       <span className="font-bold text-deep-ink">{alert.assetTag || 'SYS-EVENT'}</span>
                       <span>{alert.timestamp?.split('T')[0] || 'Today'}</span>
                    </div>
                 </div>
              ))}
           </div>
        </div>

      </div>

      {/* BOTTOM ROW: 60/40 SPLIT */}
      <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
        
        {/* LEFT: RECENT LIFECYCLE */}
        <div className="lg:col-span-6 bg-white border border-soft-sage flex flex-col min-h-[300px]">
           <div className="px-4 py-3 border-b border-soft-sage bg-paper-mint/50">
             <h2 className="text-[11px] font-bold text-deep-ink uppercase tracking-widest">RECENT LIFECYCLE</h2>
           </div>
           <div className="overflow-x-auto flex-1">
             <table className="w-full text-left">
               <thead className="bg-forest text-[10px] uppercase tracking-wider text-soft-sage font-mono">
                 <tr>
                   <th className="py-2.5 px-4 font-normal">Time</th>
                   <th className="py-2.5 px-4 font-normal">Actor</th>
                   <th className="py-2.5 px-4 font-normal">Action</th>
                   <th className="py-2.5 px-4 font-normal">Asset</th>
                   <th className="py-2.5 px-4 text-right font-normal">Result</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-soft-sage/30 text-[12px]">
                 {activities.slice(0, 6).map((act, i) => (
                   <tr key={act.id || i} className="hover:bg-paper-mint/30 transition-colors">
                     <td className="py-3 px-4 font-mono text-[10px] text-deep-teal">{act.timestamp?.split('T')[0] || 'N/A'}</td>
                     <td className="py-3 px-4 text-deep-ink font-medium">{act.performedBy}</td>
                     <td className="py-3 px-4">
                       <span className="text-[10px] font-mono font-bold text-deep-teal uppercase">
                         {act.type}
                       </span>
                     </td>
                     <td className="py-3 px-4">
                       <div className="font-mono font-bold text-deep-ink">{act.assetTag}</div>
                     </td>
                     <td className="py-3 px-4 text-right">
                       <span className="text-[10px] font-mono font-bold text-forest uppercase">SUCCESS</span>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
        </div>

        {/* RIGHT: UTILIZATION TREND + DISTRIBUTION */}
        <div className="lg:col-span-4 flex flex-col gap-6">
           
           {/* UTILIZATION TREND */}
           <div className="bg-white border border-soft-sage flex flex-col h-[180px]">
             <div className="px-4 py-2 border-b border-soft-sage bg-paper-mint/50 flex justify-between items-center shrink-0">
               <h2 className="text-[11px] font-bold text-deep-ink uppercase tracking-widest">UTILIZATION TREND</h2>
               <span className="text-[10px] font-mono text-soft-sage uppercase">Last 8 Months</span>
             </div>
             <div className="flex-1 p-4 pb-0">
               <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={chartData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                   <defs>
                     <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#235347" stopOpacity={0.2}/>
                       <stop offset="95%" stopColor="#235347" stopOpacity={0}/>
                     </linearGradient>
                   </defs>
                   <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#163832', fontFamily: 'monospace' }} dy={5} />
                   <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#163832', fontFamily: 'monospace' }} />
                   <Tooltip contentStyle={{ backgroundColor: '#051F20', border: 'none', color: '#DAF1DE', fontSize: '11px', fontFamily: 'monospace' }} />
                   <Area type="monotone" dataKey="value" stroke="#235347" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
                 </AreaChart>
               </ResponsiveContainer>
             </div>
           </div>

           {/* DISTRIBUTION */}
           <div className="bg-white border border-soft-sage flex flex-col flex-1 min-h-[180px]">
             <div className="px-4 py-2 border-b border-soft-sage bg-paper-mint/50 flex justify-between items-center shrink-0">
               <h2 className="text-[11px] font-bold text-deep-ink uppercase tracking-widest">CATEGORY DISTRIBUTION</h2>
               <span className="text-[10px] font-mono text-soft-sage uppercase">What do we own?</span>
             </div>
             <div className="flex-1 p-4 flex flex-col justify-center gap-3">
                {categoryData.slice(0,4).map((cat, i) => (
                  <div key={i} className="flex items-center gap-3">
                     <span className="text-[11px] text-deep-ink w-16 truncate">{cat.name}</span>
                     <div className="flex-1 h-2 bg-paper-mint rounded-sm overflow-hidden">
                        <div className="h-full bg-asset-teal" style={{ width: `${Math.min(100, (cat.value / 200) * 100)}%` }} />
                     </div>
                     <span className="text-[10px] font-mono font-bold text-deep-teal w-8 text-right">{cat.value}</span>
                  </div>
                ))}
             </div>
           </div>

        </div>

      </div>

    </div>
  );
};
