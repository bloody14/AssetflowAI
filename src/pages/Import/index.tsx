import React, { useState, useEffect } from 'react';
import { Upload, Check, AlertTriangle, X, FileText, Database } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { PageHeader } from '../../components/ui/PageHeader';
import { importService } from '../../services/importService';

export const ImportPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<'upload' | 'validate' | 'import'>('upload');
  const [isDragging, setIsDragging] = useState(false);
  const [validationResult, setValidationResult] = useState<any>(null);
  const [isValidating, setIsValidating] = useState(false);
  const [isImporting, setIsImporting] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      if (currentStep === 'validate') {
        setIsValidating(true);
        await new Promise(r => setTimeout(r, 800));
        const result = await importService.validateFile();
        setValidationResult(result);
        setIsValidating(false);
      } else if (currentStep === 'import') {
        setIsImporting(true);
        await new Promise(r => setTimeout(r, 1500));
        setIsImporting(false);
      }
    };
    loadData();
  }, [currentStep]);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    setCurrentStep('validate');
  };

  const validationRows = [
    { serial: 'SN-DL5420-001', category: 'Laptop', location: 'CSE Laboratory', result: 'VALID', status: 'success' },
    { serial: 'SN-DL5420-002', category: 'Laptop', location: 'CSE Laboratory', result: 'VALID', status: 'success' },
    { serial: 'SN-DL5420-003', category: 'Laptop', location: 'CSE Laboratory', result: 'DUPLICATE', status: 'warning' },
    { serial: 'SN-SRV-001', category: 'Server', location: 'Data Center A', result: 'VALID', status: 'success' },
    { serial: 'N/A', category: 'Monitor', location: 'HQ', result: 'MISSING SERIAL', status: 'error' },
    { serial: 'SN-PRN-005', category: 'Printer', location: 'Admin Dept', result: 'VALID', status: 'success' },
  ];

  return (
    <div className="font-sans max-w-[1200px] mx-auto space-y-6 pb-12">
      <PageHeader 
        eyebrow="INVENTORY"
        heading="DATA INGESTION CONSOLE"
        subheading="Batch registry update via manifest upload."
        actions={
          <div className="flex gap-1 border border-soft-sage bg-white p-1">
             {['01 UPLOAD', '02 VALIDATE', '03 IMPORT'].map((step, i) => {
               const active = 
                  (i===0 && currentStep==='upload') || 
                  (i===1 && currentStep==='validate') || 
                  (i===2 && currentStep==='import');
               return (
                 <div key={step} className={`px-4 py-1.5 text-[10px] font-mono font-bold tracking-widest ${active ? 'bg-forest text-paper-mint' : 'text-soft-sage'}`}>
                   {step}
                 </div>
               );
             })}
          </div>
        }
      />

      <div className="w-full">
        {currentStep === 'upload' && (
          <div 
            className={`border border-soft-sage h-[400px] flex flex-col items-center justify-center bg-white transition-colors
              ${isDragging ? 'bg-paper-mint/30' : 'hover:bg-paper-mint/10'}`}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
          >
            <div className="w-16 h-16 bg-paper-mint/50 border border-soft-sage flex items-center justify-center mb-6">
               <Upload className="text-deep-teal" size={24} />
            </div>
            <h3 className="text-base font-bold text-deep-ink mb-1 tracking-tight">Drop manifest file here</h3>
            <p className="text-[12px] text-deep-teal mb-6 font-mono">Accepts .csv, .xlsx</p>
            <Button onClick={() => setCurrentStep('validate')} className="bg-forest text-paper-mint border-none hover:bg-deep-teal">
              Browse Files
            </Button>
          </div>
        )}

        {currentStep === 'validate' && (
          <div className="space-y-6">
            <div className="grid grid-cols-5 border border-soft-sage bg-white">
               <div className="p-4 border-r border-soft-sage">
                  <span className="text-[10px] font-mono text-soft-sage uppercase tracking-widest block mb-1">Source File</span>
                  <div className="flex items-center gap-2 text-[12px] font-mono font-bold text-deep-ink">
                    <FileText size={14} className="text-deep-teal" /> supplier_assets_aug.csv
                  </div>
               </div>
               <div className="p-4 border-r border-soft-sage bg-paper-mint/20">
                  <span className="text-[10px] font-mono text-soft-sage uppercase tracking-widest block mb-1">Records</span>
                  <span className="text-2xl font-bold font-mono text-deep-ink">53</span>
               </div>
               <div className="p-4 border-r border-soft-sage bg-paper-mint/50">
                  <span className="text-[10px] font-mono text-forest uppercase tracking-widest block mb-1">Valid</span>
                  <span className="text-2xl font-bold font-mono text-forest">48</span>
               </div>
               <div className="p-4 border-r border-soft-sage bg-amber-50">
                  <span className="text-[10px] font-mono text-amber-700 uppercase tracking-widest block mb-1">Duplicates</span>
                  <span className="text-2xl font-bold font-mono text-amber-700">3</span>
               </div>
               <div className="p-4 bg-red-50">
                  <span className="text-[10px] font-mono text-red-700 uppercase tracking-widest block mb-1">Missing</span>
                  <span className="text-2xl font-bold font-mono text-red-700">2</span>
               </div>
            </div>

            <div className="bg-white border border-soft-sage flex flex-col">
              <div className="p-3 border-b border-soft-sage bg-deep-ink flex justify-between items-center">
                 <h2 className="text-[11px] font-bold text-paper-mint uppercase tracking-widest">Validation Pipeline Results</h2>
                 <Button size="sm" onClick={() => setCurrentStep('import')} disabled={isValidating} className="bg-asset-teal text-white border-none hover:bg-forest h-7 text-[10px]">
                   Execute Import
                 </Button>
              </div>
              
              <div className="overflow-x-auto max-h-[500px]">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-paper-mint/50 text-[10px] uppercase tracking-wider text-deep-teal font-mono sticky top-0 border-b border-soft-sage">
                    <tr>
                      <th className="py-2 px-4 font-normal">Row</th>
                      <th className="py-2 px-4 font-normal">Serial</th>
                      <th className="py-2 px-4 font-normal">Category</th>
                      <th className="py-2 px-4 font-normal">Location</th>
                      <th className="py-2 px-4 text-right font-normal">Result</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-soft-sage/30 text-[12px]">
                    {isValidating ? (
                       <tr>
                         <td colSpan={5} className="p-12 text-center text-deep-teal font-mono text-[11px] animate-pulse uppercase tracking-widest">
                           Verifying data integrity...
                         </td>
                       </tr>
                    ) : (
                       validationRows.map((row, i) => (
                        <tr key={i} className="hover:bg-paper-mint/20 transition-colors">
                          <td className="py-2 px-4 font-mono text-soft-sage text-[10px]">{i + 1}</td>
                          <td className="py-2 px-4 font-mono font-bold text-deep-ink">{row.serial}</td>
                          <td className="py-2 px-4 text-deep-ink">{row.category}</td>
                          <td className="py-2 px-4 text-deep-teal">{row.location}</td>
                          <td className="py-2 px-4 text-right">
                             <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 border text-[10px] font-mono font-bold uppercase tracking-widest
                               ${row.status === 'success' ? 'border-forest text-forest bg-paper-mint/50' : 
                                 row.status === 'warning' ? 'border-amber-700 text-amber-700 bg-amber-50' : 
                                 'border-red-700 text-red-700 bg-red-50'}`}
                             >
                                {row.result}
                             </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {currentStep === 'import' && (
          <div className="border border-soft-sage h-[400px] flex flex-col items-center justify-center bg-white">
            {isImporting ? (
              <>
                <div className="w-16 h-16 border-2 border-paper-mint border-t-asset-teal rounded-full animate-spin mb-6" />
                <h3 className="text-[12px] font-bold text-deep-ink mb-1 font-mono tracking-widest">EXECUTING BATCH IMPORT</h3>
                <p className="text-[11px] text-deep-teal font-mono">Writing 48 records to registry...</p>
              </>
            ) : (
              <>
                <div className="w-16 h-16 bg-paper-mint/50 border border-soft-sage flex items-center justify-center mb-6">
                  <Check className="text-asset-teal" size={24} />
                </div>
                <h3 className="text-xl font-bold text-deep-ink mb-2 tracking-tight">Ingestion Complete</h3>
                <p className="text-[12px] text-deep-teal mb-8 font-mono">48 assets successfully registered.</p>
                <div className="flex gap-4">
                   <Button variant="secondary" onClick={() => setCurrentStep('upload')} className="border-soft-sage text-deep-ink bg-white hover:bg-paper-mint">
                     Import Another
                   </Button>
                   <Button onClick={() => window.location.href = '/assets'} className="bg-forest text-paper-mint border-none hover:bg-deep-teal">
                     View Registry
                   </Button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
