import React from 'react';
import { 
  SlidersHorizontal, Volume2, VolumeX, Sparkles, Download, 
  RotateCcw, Laptop, Terminal, Palette, Plus
} from 'lucide-react';
import { TouchBarPreset } from '../types';
import { PRESETS } from '../data/presets';

interface HeaderProps {
  currentPreset: TouchBarPreset;
  onSelectPreset: (preset: TouchBarPreset) => void;
  onOpenExportModal: () => void;
  onOpenWidgetLibrary: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onResetPreset: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPreset,
  onSelectPreset,
  onOpenExportModal,
  onOpenWidgetLibrary,
  soundEnabled,
  onToggleSound,
  onResetPreset
}) => {
  return (
    <header className="w-full bg-[#141416]/95 border-b border-[#2C2C2E] sticky top-0 z-40 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        
        {/* App Title / Logo with Bold Typography */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#007AFF] to-[#0051A8] flex items-center justify-center text-white font-black shadow-lg shadow-blue-500/20 border border-blue-400/30">
            <SlidersHorizontal className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-extrabold text-[#F5F5F7] tracking-tight">TouchBar Studio</h1>
              <span className="bg-[#242428] text-blue-400 text-[10px] font-bold px-2 py-0.5 rounded-full font-mono border border-blue-500/20 uppercase tracking-wide">
                macOS M1
              </span>
            </div>
            <p className="text-[11px] font-medium text-[#8E8E93]">Offline Widget Engine & Native Code Generator</p>
          </div>
        </div>

        {/* Preset Selector with Bold Active States */}
        <div className="hidden md:flex items-center gap-1.5 bg-[#0D0D0D] p-1 rounded-xl border border-[#2C2C2E] text-xs">
          <span className="text-[#8E8E93] px-2.5 text-[11px] font-bold uppercase tracking-wider">Presets:</span>
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => onSelectPreset(preset)}
              className={`px-3.5 py-1.5 rounded-lg transition font-bold text-xs flex items-center gap-1.5 ${
                currentPreset.id === preset.id
                  ? 'bg-[#007AFF] text-white shadow-md shadow-blue-500/20'
                  : 'text-[#8E8E93] hover:text-[#F5F5F7] hover:bg-[#1C1C1E]'
              }`}
            >
              <span>{preset.name}</span>
            </button>
          ))}
        </div>

        {/* Global Controls & Export */}
        <div className="flex items-center gap-2">
          {/* Sound toggle */}
          <button
            onClick={onToggleSound}
            title={soundEnabled ? "Mute tactile haptic clicks" : "Enable tactile haptic clicks"}
            className={`p-2 sm:px-3 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition ${
              soundEnabled
                ? 'bg-[#1C1C1E] border-[#3A3A3C] text-blue-400'
                : 'bg-[#141416] border-[#2C2C2E] text-[#636366]'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            <span className="hidden sm:inline text-[11px] uppercase tracking-wider">{soundEnabled ? 'Haptics ON' : 'Muted'}</span>
          </button>

          {/* Reset */}
          <button
            onClick={onResetPreset}
            title="Reset preset to defaults"
            className="p-2 rounded-xl bg-[#1C1C1E] hover:bg-[#2C2C2E] border border-[#2C2C2E] text-[#8E8E93] hover:text-[#F5F5F7] transition"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Add widget button */}
          <button
            onClick={onOpenWidgetLibrary}
            className="px-3.5 py-2 rounded-xl bg-[#1C1C1E] hover:bg-[#2C2C2E] border border-[#3A3A3C] text-[#F5F5F7] text-xs font-bold flex items-center gap-1.5 transition"
          >
            <Plus className="w-4 h-4 text-blue-400 stroke-[3]" />
            <span className="hidden sm:inline">Add Widget</span>
          </button>

          {/* Export button */}
          <button
            onClick={onOpenExportModal}
            className="px-4 py-2 rounded-xl bg-[#007AFF] hover:bg-[#0066D6] text-white text-xs font-extrabold flex items-center gap-1.5 transition shadow-lg shadow-blue-500/25 active:scale-95"
          >
            <Download className="w-4 h-4 stroke-[2.5]" />
            <span>Export for Mac</span>
          </button>
        </div>

      </div>
    </header>
  );
};
