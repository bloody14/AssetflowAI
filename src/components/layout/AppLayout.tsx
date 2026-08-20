import React, { useState, createContext } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { MobileNav } from './MobileNav';

interface LayoutContextType {
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (v: boolean) => void;
  mobileSidebarOpen: boolean;
  setMobileSidebarOpen: (v: boolean) => void;
}

export const LayoutContext = createContext<LayoutContextType>({
  sidebarCollapsed: false,
  setSidebarCollapsed: () => {},
  mobileSidebarOpen: false,
  setMobileSidebarOpen: () => {},
});

export const AppLayout: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <LayoutContext.Provider
      value={{
        sidebarCollapsed,
        setSidebarCollapsed,
        mobileSidebarOpen,
        setMobileSidebarOpen,
      }}
    >
      <div className="flex h-screen bg-paper-mint font-sans overflow-hidden">
        
        {/* Desktop Sidebar */}
        <Sidebar />
        
        {/* Mobile Navigation Drawer */}
        <MobileNav />

        {/* Main Content Area */}
        <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ease-in-out ${sidebarCollapsed ? 'lg:pl-0' : 'lg:pl-[250px]'}`}>
          
          <Header />
          
          <main className="flex-1 overflow-y-auto relative">
            {/* Subtle Engineering Grid Texture */}
            <div 
              className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-multiply"
              style={{ 
                backgroundImage: 'linear-gradient(#0B2B26 1px, transparent 1px), linear-gradient(90deg, #0B2B26 1px, transparent 1px)', 
                backgroundSize: '24px 24px' 
              }}
            />
            
            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8 h-full relative z-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={location.pathname}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="h-full"
                >
                  <Outlet />
                </motion.div>
              </AnimatePresence>
            </div>
          </main>
          
        </div>
      </div>
    </LayoutContext.Provider>
  );
};
