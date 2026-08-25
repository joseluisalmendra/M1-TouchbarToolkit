import React from 'react';
import { 
  Sparkles, Sliders, Cpu, Terminal, Palette, Wand2, RefreshCw, Eye, Key, Check
} from 'lucide-react';
import { TouchBarPreset, TouchBarWidget } from '../types';

interface QuickTweakerPanelProps {
  preset: TouchBarPreset;
  onUpdatePreset: (updated: TouchBarPreset) => void;
  onSelectWidgetForEdit: (widget: TouchBarWidget) => void;
}

export const QuickTweakerPanel: React.FC<QuickTweakerPanelProps> = ({
  preset,
  onUpdatePreset,
  onSelectWidgetForEdit
}) => {
  const handleToggleEscKey = () => {
    onUpdatePreset({
      ...preset,
      hasEscKey: !preset.hasEscKey
    });
  };

  const handleEscKeyLabelChange = (newLabel: string) => {
    onUpdatePreset({
      ...preset,
      escKeyConfig: {
        label: newLabel,
        action: 'Escape',
        color: preset.escKeyConfig?.color || '#ff453a'
      }
    });
  };

  const handleApplyTheme = (themeName: string, bgColor: string, textColor: string) => {
    const updatedWidgets = preset.widgets.map(w => ({
      ...w,
      backgroundColor: bgColor,
      textColor: textColor
    }));
    const updatedControlStrip = preset.controlStripWidgets.map(w => ({
      ...w,
      backgroundColor: bgColor,
      textColor: textColor
    }));

    onUpdatePreset({
      ...preset,
      theme: themeName,
      widgets: updatedWidgets,
      controlStripWidgets: updatedControlStrip
    });
  };

  return (
    <div className="w-full max-w-6xl bg-[#141416] rounded-2xl p-5 sm:p-6 border border-[#2C2C2E] space-y-6 shadow-xl">
      
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2C2C2E] pb-4">
        <div className="flex items-center gap-2.5">
          <Wand2 className="w-5 h-5 text-blue-400 stroke-[2.5]" />
          <h2 className="text-base font-extrabold text-[#F5F5F7] tracking-tight">Live TouchBar Tweaker & Quick Controls</h2>
        </div>
        <div className="text-xs text-[#8E8E93] font-medium">
          Total Active Items: <span className="text-blue-400 font-black font-mono">{preset.widgets.length + preset.controlStripWidgets.length}</span>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        
        {/* Section 1: ESC Key & Physical Layout */}
        <div className="space-y-3.5 bg-[#0D0D0D] p-4 sm:p-5 rounded-2xl border border-[#2C2C2E]">
          <div className="flex items-center gap-2 text-xs font-bold text-[#F5F5F7] uppercase tracking-wider">
            <Key className="w-4 h-4 text-rose-400 stroke-[2.5]" />
            <span>ESC Key Behavior</span>
          </div>
          
          <div className="flex items-center justify-between text-xs text-[#F5F5F7] font-medium">
            <span>Show Dedicated ESC Key</span>
            <input
              type="checkbox"
              checked={preset.hasEscKey}
              onChange={handleToggleEscKey}
              className="w-4 h-4 accent-[#007AFF] rounded cursor-pointer"
            />
          </div>

          {preset.hasEscKey && (
            <div className="space-y-2 pt-1">
              <label className="text-[11px] text-[#8E8E93] font-bold uppercase tracking-wider block">ESC Key Label</label>
              <div className="flex gap-1.5">
                {['ESC', 'VIM', '⎋', 'EXIT'].map(lbl => (
                  <button
                    key={lbl}
                    onClick={() => handleEscKeyLabelChange(lbl)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition ${
                      preset.escKeyConfig?.label === lbl
                        ? 'bg-rose-600 text-white font-black shadow-md'
                        : 'bg-[#1C1C1E] text-[#8E8E93] hover:text-white border border-[#2C2C2E]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Section 2: Global OLED Theme & Contrast */}
        <div className="space-y-3.5 bg-[#0D0D0D] p-4 sm:p-5 rounded-2xl border border-[#2C2C2E]">
          <div className="flex items-center gap-2 text-xs font-bold text-[#F5F5F7] uppercase tracking-wider">
            <Palette className="w-4 h-4 text-blue-400 stroke-[2.5]" />
            <span>OLED Color Presets</span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => handleApplyTheme('matte_dark', '#1c1c1e', '#f2f2f7')}
              className="p-2.5 bg-[#161618] hover:bg-[#1F1F22] border border-[#2C2C2E] rounded-xl text-left text-[#F5F5F7] text-[11px] font-bold transition flex items-center gap-2"
            >
              <span className="w-3 h-3 rounded-full bg-[#1c1c1e] border border-[#3A3A3C]" />
              <span>Apple Matte</span>
            </button>

            <button
              onClick={() => handleApplyTheme('matrix_green', '#031a0e', '#30d158')}
              className="p-2.5 bg-[#161618] hover:bg-[#1F1F22] border border-[#2C2C2E] rounded-xl text-left text-emerald-400 text-[11px] font-bold transition flex items-center gap-2"
            >
              <span className="w-3 h-3 rounded-full bg-[#30d158]" />
              <span>Matrix Terminal</span>
            </button>

            <button
              onClick={() => handleApplyTheme('cyber_blue', '#041629', '#0a84ff')}
              className="p-2.5 bg-[#161618] hover:bg-[#1F1F22] border border-[#2C2C2E] rounded-xl text-left text-blue-400 text-[11px] font-bold transition flex items-center gap-2"
            >
              <span className="w-3 h-3 rounded-full bg-[#0a84ff]" />
              <span>Cyber Neon</span>
            </button>

            <button
              onClick={() => handleApplyTheme('nordic_ice', '#131b26', '#88c0d0')}
              className="p-2.5 bg-[#161618] hover:bg-[#1F1F22] border border-[#2C2C2E] rounded-xl text-left text-cyan-300 text-[11px] font-bold transition flex items-center gap-2"
            >
              <span className="w-3 h-3 rounded-full bg-[#88c0d0]" />
              <span>Nordic Frost</span>
            </button>
          </div>
        </div>

        {/* Section 3: Active Widgets Quick Jump */}
        <div className="space-y-3.5 bg-[#0D0D0D] p-4 sm:p-5 rounded-2xl border border-[#2C2C2E]">
          <div className="flex items-center gap-2 text-xs font-bold text-[#F5F5F7] uppercase tracking-wider">
            <Sliders className="w-4 h-4 text-blue-400 stroke-[2.5]" />
            <span>Active Widgets Quick Editor</span>
          </div>

          <div className="max-h-28 overflow-y-auto space-y-1.5 pr-1 scrollbar-none">
            {preset.widgets.map((w) => (
              <div
                key={w.id}
                onClick={() => onSelectWidgetForEdit(w)}
                className="px-3 py-2 bg-[#161618] hover:bg-[#1F1F22] rounded-xl border border-[#2C2C2E] cursor-pointer flex items-center justify-between text-xs text-[#F5F5F7] font-semibold transition"
              >
                <span className="truncate">{w.label || w.title}</span>
                <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-[#242428] text-[#8E8E93] font-mono font-bold">
                  {w.type}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
