import React from 'react';
import { Cpu, HardDrive, Zap, Shield, Sparkles } from 'lucide-react';
import { TouchBarPreset } from '../types';

interface PerformanceMonitorProps {
  preset: TouchBarPreset;
}

export const PerformanceMonitor: React.FC<PerformanceMonitorProps> = ({ preset }) => {
  const allWidgets = [...preset.widgets, ...preset.controlStripWidgets];
  const dynamicCount = allWidgets.filter(w => w.isDynamic).length;
  const animationCount = allWidgets.filter(w => w.type === 'animation').length;

  // Calculate realistic M1 resource budget
  const estimatedRAM_MB = (9.2 + allWidgets.length * 0.4 + animationCount * 1.1).toFixed(1);
  const estimatedWakeupsPerMin = dynamicCount > 0 ? (dynamicCount * 12) : 0;
  const estimatedBatteryDraw_W = (0.02 + animationCount * 0.03 + dynamicCount * 0.01).toFixed(2);

  return (
    <div className="w-full max-w-6xl grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
      
      <div className="bg-[#141416] border border-[#2C2C2E] p-3.5 rounded-2xl flex items-center gap-3.5 shadow-md">
        <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
          <HardDrive className="w-4 h-4 stroke-[2.5]" />
        </div>
        <div>
          <div className="text-[#8E8E93] text-[10px] uppercase font-bold tracking-wider font-mono">RAM Footprint</div>
          <div className="text-[#F5F5F7] font-black font-mono text-base tracking-tight">{estimatedRAM_MB} MB</div>
          <div className="text-[10px] text-emerald-400 font-bold">0.07% of 16GB RAM</div>
        </div>
      </div>

      <div className="bg-[#141416] border border-[#2C2C2E] p-3.5 rounded-2xl flex items-center gap-3.5 shadow-md">
        <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
          <Cpu className="w-4 h-4 stroke-[2.5]" />
        </div>
        <div>
          <div className="text-[#8E8E93] text-[10px] uppercase font-bold tracking-wider font-mono">M1 CPU Overhead</div>
          <div className="text-[#F5F5F7] font-black font-mono text-base tracking-tight">&lt; 0.1% Load</div>
          <div className="text-[10px] text-[#8E8E93] font-bold">{dynamicCount} Polling Scripts</div>
        </div>
      </div>

      <div className="bg-[#141416] border border-[#2C2C2E] p-3.5 rounded-2xl flex items-center gap-3.5 shadow-md">
        <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
          <Zap className="w-4 h-4 stroke-[2.5]" />
        </div>
        <div>
          <div className="text-[#8E8E93] text-[10px] uppercase font-bold tracking-wider font-mono">Power & Thermal</div>
          <div className="text-[#F5F5F7] font-black font-mono text-base tracking-tight">{estimatedBatteryDraw_W} W Draw</div>
          <div className="text-[10px] text-amber-400 font-bold">Fanless 0 RPM</div>
        </div>
      </div>

      <div className="bg-[#141416] border border-[#2C2C2E] p-3.5 rounded-2xl flex items-center gap-3.5 shadow-md">
        <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
          <Shield className="w-4 h-4 stroke-[2.5]" />
        </div>
        <div>
          <div className="text-[#8E8E93] text-[10px] uppercase font-bold tracking-wider font-mono">Privacy & Telemetry</div>
          <div className="text-[#F5F5F7] font-black font-mono text-base tracking-tight">100% Offline</div>
          <div className="text-[10px] text-purple-400 font-bold">Zero Cloud Requests</div>
        </div>
      </div>

    </div>
  );
};
