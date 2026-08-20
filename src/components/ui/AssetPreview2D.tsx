import React from 'react';

interface AssetPreview2DProps {
  category: string;
  className?: string;
}

export const AssetPreview2D: React.FC<AssetPreview2DProps> = ({ category, className = '' }) => {
  const cat = category.toLowerCase();

  const renderGraphic = () => {
    if (cat.includes('laptop') || cat.includes('computer')) {
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Base */}
          <path d="M15 75 L85 75 L80 70 L20 70 Z" className="stroke-deep-teal group-hover:stroke-soft-sage transition-colors duration-200" strokeWidth="1.5" strokeLinejoin="round"/>
          {/* Screen lid */}
          <path d="M25 70 L30 30 L70 30 L75 70" className="stroke-deep-teal group-hover:stroke-soft-sage transition-colors duration-200" strokeWidth="1.5" strokeLinejoin="round"/>
          {/* Screen inner */}
          <rect x="33" y="35" width="34" height="28" rx="1" className="stroke-forest group-hover:stroke-asset-teal transition-colors duration-200" strokeWidth="1"/>
          {/* Trackpad */}
          <rect x="42" y="71.5" width="16" height="2" className="stroke-deep-teal group-hover:stroke-paper-mint transition-colors duration-200" strokeWidth="0.5"/>
          {/* Technical Accents (illuminates on hover) */}
          <circle cx="50" cy="49" r="4" className="stroke-none fill-transparent group-hover:fill-asset-teal/30 transition-colors duration-200" />
          <path d="M33 35 L40 45" className="stroke-transparent group-hover:stroke-asset-teal/60 transition-colors duration-200" strokeWidth="0.5"/>
        </svg>
      );
    }
    
    if (cat.includes('server') || cat.includes('network') || cat.includes('router') || cat.includes('ups')) {
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Server Rack Body */}
          <rect x="30" y="20" width="40" height="60" className="stroke-deep-teal group-hover:stroke-soft-sage transition-colors duration-200" strokeWidth="1.5" rx="1"/>
          {/* Slots */}
          {[25, 35, 45, 55, 65].map((y, i) => (
            <g key={y}>
              <line x1="30" y1={y} x2="70" y2={y} className="stroke-deep-teal group-hover:stroke-soft-sage transition-colors duration-200" strokeWidth="1.5"/>
              <circle cx="35" cy={y + 5} r="1.5" className={`fill-deep-teal group-hover:fill-paper-mint transition-colors duration-200`}/>
              <circle cx="40" cy={y + 5} r="1.5" className="fill-forest group-hover:fill-asset-teal transition-colors duration-200"/>
              <line x1="45" y1={y+5} x2="65" y2={y+5} className="stroke-forest group-hover:stroke-asset-teal transition-colors duration-200" strokeWidth="1"/>
            </g>
          ))}
          {/* Illumination glow */}
          <rect x="32" y="22" width="36" height="56" className="fill-transparent group-hover:fill-asset-teal/10 transition-colors duration-200"/>
        </svg>
      );
    }

    if (cat.includes('monitor') || cat.includes('display')) {
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <rect x="20" y="25" width="60" height="40" rx="2" className="stroke-deep-teal group-hover:stroke-soft-sage transition-colors duration-200" strokeWidth="1.5"/>
          <rect x="23" y="28" width="54" height="34" rx="1" className="stroke-forest group-hover:stroke-asset-teal transition-colors duration-200" strokeWidth="1"/>
          <path d="M50 65 L50 80 M40 80 L60 80" className="stroke-deep-teal group-hover:stroke-soft-sage transition-colors duration-200" strokeWidth="1.5"/>
          <circle cx="72" cy="61" r="1" className="fill-forest group-hover:fill-paper-mint transition-colors duration-200"/>
          {/* Screen Grid Illumination */}
          <g className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <line x1="23" y1="45" x2="77" y2="45" stroke="#235347" strokeWidth="0.5" strokeDasharray="2 2"/>
            <line x1="50" y1="28" x2="50" y2="62" stroke="#235347" strokeWidth="0.5" strokeDasharray="2 2"/>
            <rect x="23" y="28" width="54" height="34" fill="url(#screen-glow)" />
          </g>
          <defs>
            <radialGradient id="screen-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#8EB69B" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#235347" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>
      );
    }

    if (cat.includes('desk')) {
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M15 45 L85 45 L80 40 L20 40 Z" className="stroke-deep-teal group-hover:stroke-soft-sage transition-colors duration-200" strokeWidth="1.5" strokeLinejoin="round"/>
          <line x1="25" y1="45" x2="25" y2="75" className="stroke-deep-teal group-hover:stroke-soft-sage transition-colors duration-200" strokeWidth="1.5"/>
          <line x1="75" y1="45" x2="75" y2="75" className="stroke-deep-teal group-hover:stroke-soft-sage transition-colors duration-200" strokeWidth="1.5"/>
          <line x1="30" y1="40" x2="30" y2="70" className="stroke-forest group-hover:stroke-asset-teal transition-colors duration-200" strokeWidth="1"/>
          <line x1="70" y1="40" x2="70" y2="70" className="stroke-forest group-hover:stroke-asset-teal transition-colors duration-200" strokeWidth="1"/>
        </svg>
      );
    }

    if (cat.includes('chair')) {
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M40 30 L60 30 L58 55 L42 55 Z" className="stroke-deep-teal group-hover:stroke-soft-sage transition-colors duration-200" strokeWidth="1.5" strokeLinejoin="round"/>
          <rect x="35" y="55" width="30" height="5" rx="2" className="stroke-deep-teal group-hover:stroke-soft-sage transition-colors duration-200" strokeWidth="1.5"/>
          <line x1="50" y1="60" x2="50" y2="75" className="stroke-forest group-hover:stroke-asset-teal transition-colors duration-200" strokeWidth="1.5"/>
          <path d="M50 75 L35 85 M50 75 L65 85 M50 75 L50 85" className="stroke-deep-teal group-hover:stroke-soft-sage transition-colors duration-200" strokeWidth="1.5"/>
        </svg>
      );
    }

    if (cat.includes('printer') || cat.includes('projector')) {
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M25 40 L75 40 L80 65 L20 65 Z" className="stroke-deep-teal group-hover:stroke-soft-sage transition-colors duration-200" strokeWidth="1.5" strokeLinejoin="round"/>
          <path d="M35 25 L65 25 L70 40 L30 40 Z" className="stroke-forest group-hover:stroke-asset-teal transition-colors duration-200" strokeWidth="1"/>
          <rect x="40" y="65" width="20" height="10" className="stroke-deep-teal group-hover:stroke-paper-mint transition-colors duration-200" strokeWidth="1"/>
          <line x1="45" y1="70" x2="55" y2="70" className="stroke-forest group-hover:stroke-asset-teal transition-colors duration-200" strokeWidth="1"/>
        </svg>
      );
    }

    // Default Fallback Equipment (Isometric Box/Sensor)
    return (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <path d="M50 25 L75 38 L50 51 L25 38 Z" className="stroke-deep-teal group-hover:stroke-soft-sage transition-colors duration-200" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M25 38 L25 64 L50 77 L50 51" className="stroke-deep-teal group-hover:stroke-soft-sage transition-colors duration-200" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M75 38 L75 64 L50 77 L50 51" className="stroke-deep-teal group-hover:stroke-asset-teal transition-colors duration-200" strokeWidth="1.5" strokeLinejoin="round"/>
        <circle cx="50" cy="38" r="4" className="stroke-forest group-hover:stroke-paper-mint transition-colors duration-200" strokeWidth="1"/>
        <circle cx="50" cy="38" r="1.5" className="fill-transparent group-hover:fill-paper-mint transition-colors duration-200"/>
        {/* Core Glow */}
        <circle cx="50" cy="51" r="15" className="fill-transparent group-hover:fill-asset-teal/15 transition-colors duration-200"/>
      </svg>
    );
  };

  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-deep-ink ${className}`}>
      {/* Background technical grid */}
      <div className="absolute inset-0 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-200" 
           style={{ backgroundImage: 'radial-gradient(#8EB69B 1px, transparent 1px)', backgroundSize: '10px 10px' }} />
      {/* Center spotlight on hover */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(35,83,71,0.25)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-200 ease-out" />
      <div className="w-full h-full scale-90 group-hover:scale-[1.03] transition-transform duration-200 ease-out">
         {renderGraphic()}
      </div>
    </div>
  );
};
