import React, { useContext } from 'react';
import { Search, Bell, User, Menu } from 'lucide-react';
import { LayoutContext } from './AppLayout';
import { useLocation } from 'react-router-dom';

export const Header: React.FC = () => {
  const { setMobileSidebarOpen } = useContext(LayoutContext);
  const location = useLocation();

  // Simple context determination from pathname
  const getContextName = () => {
    const path = location.pathname.split('/')[1] || 'dashboard';
    return path.charAt(0).toUpperCase() + path.slice(1);
  };

  return (
    <header className="h-[64px] bg-white border-b border-soft-sage px-4 lg:px-6 shrink-0 z-30 relative grid grid-cols-[auto_1fr_auto] items-center gap-4">
      
      {/* LEFT: Context / Mobile Toggle */}
      <div className="flex items-center gap-3 justify-start min-w-0">
        <button 
          onClick={() => setMobileSidebarOpen(true)}
          className="p-2 text-deep-teal hover:bg-paper-mint rounded transition-colors lg:hidden flex-shrink-0"
        >
          <Menu size={20} />
        </button>
        <div className="hidden sm:flex flex-col min-w-0">
          <span className="text-[10px] font-mono tracking-widest text-soft-sage uppercase truncate">CONTEXT</span>
          <span className="text-[14px] font-bold text-deep-ink tracking-tight truncate">{getContextName()}</span>
        </div>
      </div>

      {/* CENTER: Command Bar Trigger */}
      <div className="flex justify-center w-full px-1 sm:px-4 min-w-0">
        <button className="flex items-center w-full max-w-[580px] min-w-0 md:min-w-[200px] h-[42px] bg-paper-mint/30 hover:bg-paper-mint/50 border border-soft-sage/40 hover:border-asset-teal transition-all rounded-sm px-2 sm:px-3 gap-2 sm:gap-3 group">
          <div className="flex-shrink-0 text-soft-sage group-hover:text-asset-teal transition-colors">
            <Search size={18} />
          </div>
          <div className="flex-1 text-left min-w-0">
            <span className="text-[13px] font-mono text-soft-sage group-hover:text-deep-teal truncate block">
              <span className="hidden md:inline">Search assets, locations, or command...</span>
              <span className="md:hidden">Search</span>
            </span>
          </div>
          <div className="flex-shrink-0 hidden sm:flex">
            <kbd className="px-2 py-0.5 text-[10px] font-mono font-bold text-soft-sage bg-white border border-soft-sage/50 rounded-sm">
              /
            </kbd>
          </div>
        </button>
      </div>

      {/* RIGHT: User & Notifications */}
      <div className="flex items-center justify-end gap-3 sm:gap-5 min-w-0">
        
        <button className="relative p-2 text-deep-teal hover:bg-paper-mint rounded transition-colors flex-shrink-0">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-asset-teal rounded-full border border-white"></span>
        </button>

        <div className="flex items-center gap-3 pl-3 sm:pl-5 border-l border-soft-sage/50 min-w-0">
          <div className="flex flex-col items-end hidden lg:flex min-w-0">
            <span className="text-[13px] font-bold text-deep-ink truncate">Admin User</span>
            <span className="text-[10px] font-mono text-deep-teal uppercase tracking-widest truncate">Operations</span>
          </div>
          <div className="w-8 h-8 rounded-sm bg-forest flex-shrink-0 flex items-center justify-center text-paper-mint shadow-sm">
            <User size={16} />
          </div>
        </div>

      </div>
    </header>
  );
};
