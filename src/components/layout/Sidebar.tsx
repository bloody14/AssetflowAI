import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  MapPin, 
  Upload, 
  QrCode,
  ArrowRightLeft,
  Wrench,
  Terminal,
  BarChart,
  ShieldCheck
} from 'lucide-react';
import { LayoutContext } from './AppLayout';

interface NavItem {
  name: string;
  href: string;
  icon: React.ElementType;
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

const navigation: NavGroup[] = [
  {
    label: 'OVERVIEW',
    items: [
      { name: 'Dashboard', href: '/', icon: LayoutDashboard }
    ]
  },
  {
    label: 'INVENTORY',
    items: [
      { name: 'Assets', href: '/assets', icon: Package },
      { name: 'Locations', href: '/locations', icon: MapPin },
      { name: 'Import', href: '/import', icon: Upload },
      { name: 'QR Scanner', href: '/scan', icon: QrCode }
    ]
  },
  {
    label: 'OPERATIONS',
    items: [
      { name: 'Transfers', href: '/transfers', icon: ArrowRightLeft },
      { name: 'Maintenance', href: '/maintenance', icon: Wrench }
    ]
  },
  {
    label: 'INTELLIGENCE',
    items: [
      { name: 'AI Assistant', href: '/assistant', icon: Terminal },
      { name: 'Analytics', href: '/analytics', icon: BarChart }
    ]
  },
  {
    label: 'GOVERNANCE',
    items: [
      { name: 'Audit Logs', href: '/audit', icon: ShieldCheck }
    ]
  }
];

export const Sidebar: React.FC = () => {
  const { sidebarCollapsed } = useContext(LayoutContext);

  if (sidebarCollapsed) return null;

  return (
    <div className="hidden lg:flex lg:flex-col lg:w-[250px] lg:fixed lg:inset-y-0 bg-forest border-r border-deep-teal z-40">
      
      {/* Brand */}
      <div className="h-16 flex items-center px-6 border-b border-deep-teal shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 bg-asset-teal flex items-center justify-center rounded-sm">
            <div className="w-2 h-2 bg-paper-mint rounded-sm"></div>
          </div>
          <span className="text-[15px] font-bold text-paper-mint tracking-tight">ASSETFLOW AI</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-8 scrollbar-hide">
        {navigation.map((group) => (
          <div key={group.label}>
            <div className="px-2 mb-3">
              <span className="text-[11px] font-mono font-bold tracking-widest uppercase text-soft-sage/70">
                {group.label}
              </span>
            </div>
            <div className="space-y-1">
              {group.items.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={({ isActive }) => `
                    group flex items-center gap-3 px-3 h-[44px] rounded-sm transition-all duration-200
                    ${isActive 
                      ? 'bg-deep-teal/50 text-paper-mint' 
                      : 'text-soft-sage hover:bg-deep-teal/30 hover:text-paper-mint'
                    }
                  `}
                >
                  {({ isActive }) => (
                    <>
                      <item.icon 
                        size={20} 
                        className={isActive ? 'text-asset-teal' : 'text-soft-sage group-hover:text-asset-teal transition-colors'} 
                      />
                      <span className="text-[14px] font-medium">{item.name}</span>
                      
                      {/* Active Indicator */}
                      {isActive && (
                        <div className="ml-auto w-1 h-1 rounded-full bg-asset-teal" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer / System Status */}
      <div className="p-4 border-t border-deep-teal shrink-0">
        <div className="px-3 py-3 rounded-sm bg-deep-ink/50 border border-deep-teal/50 flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-asset-teal animate-pulse" />
          <div className="flex flex-col">
            <span className="text-[11px] font-mono text-soft-sage uppercase tracking-wider">System Normal</span>
            <span className="text-[10px] font-mono text-deep-teal">v2.4.0-stable</span>
          </div>
        </div>
      </div>

    </div>
  );
};
