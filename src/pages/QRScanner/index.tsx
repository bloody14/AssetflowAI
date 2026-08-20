import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Scan, Check, Info, ShieldCheck, MapPin } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { StatusIndicator } from '../../components/ui/StatusIndicator';
import { Card } from '../../components/ui/Card';
import { pageTransition, slideUp } from '../../animations/variants';

export const QRScannerPage: React.FC = () => {
  const [scanState, setScanState] = useState<'idle' | 'scanning' | 'found' | 'preview'>('idle');

  const simulateScan = () => {
    setScanState('scanning');
    setTimeout(() => {
      setScanState('found');
      setTimeout(() => {
        setScanState('preview');
      }, 1000);
    }, 2500);
  };

  const resetScanner = () => {
    setScanState('idle');
  };

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="max-w-3xl mx-auto py-8 px-4 sm:px-6"
    >
      <div className="mb-8 text-center sm:text-left">
        <h1 className="text-3xl font-semibold text-text-primary mb-2">QR Scanner</h1>
        <p className="text-text-secondary">Scan asset tags to quickly view or update details.</p>
      </div>

      <div className="relative max-w-md mx-auto">
        <AnimatePresence mode="wait">
          {scanState !== 'preview' ? (
            <motion.div
              key="scanner"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="bg-graphite-900 rounded-2xl aspect-[3/4] sm:aspect-video relative overflow-hidden shadow-2xl flex flex-col items-center justify-center"
            >
              {/* Camera Frame UI */}
              <div className="absolute inset-0 bg-black/40" />
              
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
                {/* Corner brackets */}
                <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-asset-blue rounded-tl-xl" />
                <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-asset-blue rounded-tr-xl" />
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-asset-blue rounded-bl-xl" />
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-asset-blue rounded-br-xl" />

                {/* Scanning Animation */}
                {scanState === 'scanning' && (
                  <motion.div
                    className="absolute left-0 right-0 h-1 bg-signal-teal shadow-[0_0_15px_rgba(45,212,191,0.8)]"
                    initial={{ top: '10%' }}
                    animate={{ top: '90%' }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear", repeatType: "reverse" }}
                  />
                )}
                
                {scanState === 'found' && (
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-signal-teal text-white p-4 rounded-full shadow-xl"
                  >
                    <Check size={48} />
                  </motion.div>
                )}

                {(scanState === 'idle' || scanState === 'scanning') && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                    <Scan size={120} className="text-white" />
                  </div>
                )}
              </div>

              <div className="absolute bottom-8 text-center w-full px-6">
                <p className="text-white text-lg font-medium tracking-wide shadow-black drop-shadow-md">
                  {scanState === 'scanning' ? 'Scanning...' : scanState === 'found' ? 'Asset Identified' : 'Position QR code within frame'}
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="preview"
              variants={slideUp}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full"
            >
              <Card padding="lg" className="shadow-lg border-border-strong relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-asset-blue" />
                
                <div className="flex justify-between items-start mb-6 pt-2">
                  <div>
                    <span className="text-sm font-semibold tracking-wider text-text-muted uppercase mb-1 block">Asset Tag</span>
                    <h2 className="text-2xl font-bold text-text-primary">LAP-001</h2>
                  </div>
                  <StatusIndicator status="active" />
                </div>
                
                <div className="space-y-4 mb-8">
                  <div>
                    <h3 className="text-xl font-medium text-text-primary">Dell Latitude 5420</h3>
                    <p className="text-text-secondary">Laptop Computer</p>
                  </div>
                  
                  <div className="flex flex-col space-y-3 pt-4 border-t border-border">
                    <div className="flex items-center text-text-secondary">
                      <MapPin size={18} className="mr-3 text-text-muted" />
                      <span><strong className="text-text-primary font-medium">Location:</strong> CSE Laboratory</span>
                    </div>
                    <div className="flex items-center text-text-secondary">
                      <ShieldCheck size={18} className="mr-3 text-text-muted" />
                      <span><strong className="text-text-primary font-medium">Condition:</strong> 85% (Good)</span>
                    </div>
                    <div className="flex items-center text-text-secondary">
                      <Info size={18} className="mr-3 text-text-muted" />
                      <span><strong className="text-text-primary font-medium">Assigned to:</strong> Dr. Jane Smith</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button variant="primary" className="flex-1 justify-center py-2.5">
                    View Asset
                  </Button>
                  <Button variant="secondary" className="flex-1 justify-center py-2.5">
                    Transfer
                  </Button>
                  <Button variant="ghost" onClick={resetScanner} className="justify-center py-2.5">
                    Scan Another
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {scanState === 'idle' && (
          <div className="mt-8 text-center">
            <Button variant="secondary" onClick={simulateScan} className="px-8 shadow-sm">
              <Camera size={18} className="mr-2" />
              Simulate Scan
            </Button>
          </div>
        )}
      </div>
    </motion.div>
  );
};
