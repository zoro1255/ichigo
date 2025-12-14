import React from 'react';
import { LucideIcon } from 'lucide-react';

interface ResourceBarProps {
  value: number;
  icon: LucideIcon;
  color: string;
  label: string;
  previewChange?: number; // Show projected change on hover
}

const ResourceBar: React.FC<ResourceBarProps> = ({ value, icon: Icon, color, label, previewChange = 0 }) => {
  // Clamp value between 0 and 100 for display
  const displayValue = Math.min(100, Math.max(0, value));
  
  // Calculate preview
  const previewValue = Math.min(100, Math.max(0, value + previewChange));
  const isIncreasing = previewChange > 0;
  const isDecreasing = previewChange < 0;

  return (
    <div className="flex flex-col items-center w-full px-2">
      <div className={`mb-1 ${color}`}>
        <Icon size={24} />
      </div>
      <div className="relative w-full h-24 bg-slate-800 rounded-lg overflow-hidden border border-slate-700 shadow-inner">
        {/* Background Level Marker */}
        <div className="absolute top-[20%] w-full h-[1px] bg-slate-600 opacity-30"></div>
        <div className="absolute top-[80%] w-full h-[1px] bg-slate-600 opacity-30"></div>

        {/* The Bar */}
        <div 
          className={`absolute bottom-0 w-full transition-all duration-500 ease-out ${
            displayValue > 80 || displayValue < 20 ? 'animate-pulse bg-red-500' : 'bg-slate-200'
          }`}
          style={{ height: `${displayValue}%`, opacity: 0.8 }}
        />

        {/* Preview Indicator */}
        {previewChange !== 0 && (
          <div 
            className={`absolute bottom-0 w-full transition-all duration-300 opacity-50 ${isIncreasing ? 'bg-green-400' : 'bg-red-400'}`}
            style={{ 
              height: `${Math.abs(previewValue - displayValue)}%`,
              bottom: isIncreasing ? `${displayValue}%` : `${previewValue}%`
            }}
          />
        )}
      </div>
      <span className="text-xs text-slate-400 mt-1 uppercase tracking-widest font-bold">{label}</span>
    </div>
  );
};

export default ResourceBar;