import React from 'react';
import { 
  Sparkles, Sliders, Cpu, Terminal, Palette, Wand2, RefreshCw, Eye, Key, Check,
  Trash2, Settings2, Plus, Download, FileCode, Zap
} from 'lucide-react';
import { TouchBarPreset, TouchBarWidget } from '../types';

interface QuickTweakerPanelProps {
  preset: TouchBarPreset;
  onUpdatePreset: (updated: TouchBarPreset) => void;
  onSelectWidgetForEdit: (widget: TouchBarWidget) => void;
  onRemoveWidget: (widgetId: string, isControlStrip: boolean) => void;
  onOpenExportModal: () => void;
  onOpenWidgetLibrary: () => void;
}

export const QuickTweakerPanel: React.FC<QuickTweakerPanelProps> = ({
  preset,
  onUpdatePreset,
  onSelectWidgetForEdit,
  onRemoveWidget,
  onOpenExportModal,
  onOpenWidgetLibrary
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

  const allActiveWidgets = [
    ...preset.widgets.map(w => ({ ...w, isControlStrip: false })),
    ...preset.controlStripWidgets.map(w => ({ ...w, isControlStrip: true }))
  ];

  return (
    <div className="w-full max-w-6xl bg-[#141416] rounded-2xl p-5 sm:p-6 border border-[#2C2C2E] space-y-6 shadow-xl">
      
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2C2C2E] pb-4">
        <div className="flex items-center gap-2.5">
          <Wand2 className="w-5 h-5 text-blue-400 stroke-[2.5]" />
          <h2 className="text-base font-extrabold text-[#F5F5F7] tracking-tight">Live TouchBar Tweaker & Quick Controls</h2>
        </div>
        <div className="flex items-center gap-3 text-xs text-[#8E8E93] font-medium">
          <span>Active Items: <strong className="text-blue-400 font-black font-mono">{allActiveWidgets.length}</strong></span>
          <button
            onClick={onOpenExportModal}
            className="px-3 py-1 bg-[#007AFF] hover:bg-[#0066D6] text-white rounded-lg font-bold flex items-center gap-1.5 transition text-[11px] shadow-sm"
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>Generate Files</span>
          </button>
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

        {/* Section 3: Active Widgets Quick Manager with Direct Delete */}
        <div className="space-y-3.5 bg-[#0D0D0D] p-4 sm:p-5 rounded-2xl border border-[#2C2C2E] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#F5F5F7] uppercase tracking-wider mb-2.5">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-blue-400 stroke-[2.5]" />
                <span>Active Items List</span>
              </div>
              <button
                onClick={onOpenWidgetLibrary}
                className="text-[11px] text-blue-400 hover:text-blue-300 flex items-center gap-1 font-bold lowercase first-letter:uppercase"
              >
                <Plus className="w-3 h-3" />
                <span>Add</span>
              </button>
            </div>

            <div className="max-h-36 overflow-y-auto space-y-1.5 pr-1 scrollbar-none">
              {allActiveWidgets.length === 0 ? (
                <div className="text-center py-4 text-xs text-[#8E8E93]">
                  No items configured. Click + Add above!
                </div>
              ) : (
                allActiveWidgets.map((w) => (
                  <div
                    key={w.id}
                    className="px-2.5 py-1.5 bg-[#161618] hover:bg-[#1F1F22] rounded-xl border border-[#2C2C2E] flex items-center justify-between text-xs text-[#F5F5F7] font-semibold transition group"
                  >
                    <div 
                      onClick={() => onSelectWidgetForEdit(w)}
                      className="flex items-center gap-2 truncate cursor-pointer flex-1 min-w-0"
                    >
                      <span className="truncate">{w.label || w.title}</span>
                      {w.isControlStrip && (
                        <span className="text-[8px] uppercase px-1 py-0.2 rounded bg-purple-950 text-purple-300 font-mono font-bold shrink-0">
                          Strip
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1 shrink-0 ml-2">
                      <button
                        onClick={() => onSelectWidgetForEdit(w)}
                        className="p-1 text-[#8E8E93] hover:text-blue-400 transition"
                        title="Configure widget settings"
                      >
                        <Settings2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onRemoveWidget(w.id, w.isControlStrip)}
                        className="p-1 text-rose-500 hover:text-rose-400 hover:bg-rose-950/40 rounded transition"
                        title="Remove widget from TouchBar"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="pt-2 border-t border-[#2C2C2E]/60 flex items-center justify-between text-[11px] text-[#8E8E93]">
            <span>Click 🗑️ to remove any item</span>
            <button
              onClick={onOpenExportModal}
              className="text-blue-400 hover:text-blue-300 font-bold"
            >
              Export All →
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

