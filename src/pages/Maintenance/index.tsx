import React, { useState, useEffect } from 'react';
import { Wrench, Calendar, AlertCircle, AlertTriangle } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { PageHeader } from '../../components/ui/PageHeader';
import { maintenanceService } from '../../services/maintenanceService';

export const MaintenancePage: React.FC = () => {
  const [tasks, setTasks] = useState<any[]>([]);
  const [metrics, setMetrics] = useState<any>(null);

  useEffect(() => {
    const loadData = async () => {
      const [t, m] = await Promise.all([
        maintenanceService.getTasks(),
        maintenanceService.getMetrics(),
      ]);
      setTasks(t);
      setMetrics(m);
    };
    loadData();
  }, []);

  const getRiskColor = (risk: string) => {
    if (!risk) return 'text-soft-sage border-soft-sage';
    const r = risk.toLowerCase();
    if (r === 'high' || r === 'critical') return 'text-red-700 bg-red-50 border-red-700';
    if (r === 'medium') return 'text-amber-700 bg-amber-50 border-amber-700';
    return 'text-asset-teal bg-paper-mint border-asset-teal';
  };

  return (
    <div className="font-sans p-6 lg:p-8 max-w-[1600px] mx-auto space-y-6 pb-12">
      
      <PageHeader 
        eyebrow="OPERATIONS"
        heading="MAINTENANCE OPERATIONS"
        subheading="System-wide technical schedule and active alerts."
        actions={
          <>
            <Button variant="secondary" size="sm" className="bg-white border-soft-sage text-deep-ink">Export Schedule</Button>
            <Button variant="primary" size="sm" className="bg-forest border-none text-paper-mint hover:bg-deep-teal">Schedule Maintenance</Button>
          </>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
        
        {/* Main Table */}
        <div className="lg:col-span-7 bg-white border border-soft-sage flex flex-col">
          <div className="p-3 border-b border-soft-sage bg-paper-mint/50 flex items-center justify-between">
            <h2 className="text-[11px] font-bold text-deep-ink uppercase tracking-widest">Active Schedule</h2>
            <div className="flex gap-4">
               <span className="text-[10px] font-mono text-deep-teal uppercase"><Calendar size={12} className="inline mr-1" /> {metrics?.scheduled || 0} Scheduled</span>
               <span className="text-[10px] font-mono text-red-700 uppercase"><AlertCircle size={12} className="inline mr-1" /> {metrics?.overdue || 0} Overdue</span>
            </div>
          </div>
          
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left border-collapse whitespace-nowrap">
              <thead className="bg-forest text-[10px] uppercase tracking-wider text-soft-sage font-mono">
                <tr>
                  <th className="py-3 px-4 font-normal">Asset</th>
                  <th className="py-3 px-4 font-normal">Issue / Task</th>
                  <th className="py-3 px-4 font-normal">Priority</th>
                  <th className="py-3 px-4 font-normal">Due Date</th>
                  <th className="py-3 px-4 font-normal">Risk</th>
                  <th className="py-3 px-4 font-normal">Assigned</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-soft-sage/30 text-[12px]">
                {tasks.length > 0 ? tasks.map((task, i) => (
                  <tr key={task.id || i} className="hover:bg-paper-mint/20 transition-colors cursor-pointer group">
                    <td className="py-3 px-4">
                      <div className="font-bold text-deep-ink group-hover:text-asset-teal transition-colors">{task.assetName || 'Unknown Asset'}</div>
                      <div className="text-[10px] font-mono text-soft-sage">{task.assetTag || 'SYS-000'}</div>
                    </td>
                    <td className="py-3 px-4 text-deep-ink max-w-[200px] truncate">{task.title || task.type}</td>
                    <td className="py-3 px-4">
                       <span className="text-[10px] font-mono font-bold uppercase text-deep-teal">{task.priority}</span>
                    </td>
                    <td className="py-3 px-4 font-mono text-deep-teal">{task.scheduledDate}</td>
                    <td className="py-3 px-4">
                       <span className={`inline-block px-2 py-0.5 border text-[10px] font-mono font-bold uppercase tracking-widest ${getRiskColor(task.riskLevel || 'medium')}`}>
                         {task.riskLevel || 'MEDIUM'}
                       </span>
                    </td>
                    <td className="py-3 px-4 text-deep-teal">{task.assignedTo || '--'}</td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={6} className="p-12 text-center text-soft-sage text-[11px] font-mono tracking-widest uppercase">No maintenance tasks found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Panel */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          
          <div className="bg-white border border-soft-sage">
            <div className="p-3 border-b border-soft-sage bg-deep-ink flex items-center gap-2">
              <AlertTriangle size={14} className="text-paper-mint" />
              <h2 className="text-[11px] font-bold text-paper-mint uppercase tracking-widest">Operational Attention</h2>
            </div>
            <div className="p-4 space-y-4">
              <div className="flex flex-col gap-1 border-b border-soft-sage pb-3">
                <span className="text-[12px] font-bold text-deep-ink">Cooling Unit Failure Imminent</span>
                <span className="text-[10px] font-mono text-deep-teal">SRV-RACK-002 • Data Center A</span>
                <span className="text-[10px] uppercase text-red-700 mt-1 font-bold">Action Required: 24h</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[12px] font-bold text-deep-ink">Generator Overdue Service</span>
                <span className="text-[10px] font-mono text-deep-teal">PWR-GEN-001 • Facility B</span>
                <span className="text-[10px] uppercase text-amber-700 mt-1 font-bold">Action Required: 72h</span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-soft-sage flex flex-col">
             <div className="p-3 border-b border-soft-sage bg-paper-mint/50">
               <h2 className="text-[11px] font-bold text-deep-ink uppercase tracking-widest">Quick Actions</h2>
             </div>
             <div className="p-4 flex flex-col gap-2">
               <Button variant="secondary" className="w-full justify-start text-[12px] bg-white border-soft-sage text-deep-ink hover:bg-paper-mint">Log Maintenance Event</Button>
               <Button variant="secondary" className="w-full justify-start text-[12px] bg-white border-soft-sage text-deep-ink hover:bg-paper-mint">Escalate Issue</Button>
               <Button variant="secondary" className="w-full justify-start text-[12px] bg-white border-soft-sage text-deep-ink hover:bg-paper-mint">View Repair History</Button>
             </div>
          </div>

        </div>

      </div>
    </div>
  );
};
