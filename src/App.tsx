import React, { useState, useEffect } from 'react';
import { PRESETS } from './data/presets';
import { TouchBarPreset, TouchBarWidget } from './types';
import { Header } from './components/Header';
import { TouchBarCanvas } from './components/TouchBarCanvas';
import { PerformanceMonitor } from './components/PerformanceMonitor';
import { QuickTweakerPanel } from './components/QuickTweakerPanel';
import { WidgetEditorModal } from './components/WidgetEditorModal';
import { WidgetLibraryDrawer } from './components/WidgetLibraryDrawer';
import { ExportModal } from './components/ExportModal';
import { audioEngine } from './utils/audio';
import { 
  Sparkles, Terminal, ShieldCheck, Zap, Laptop, ArrowRight, Play, Info
} from 'lucide-react';

export default function App() {
  const [currentPreset, setCurrentPreset] = useState<TouchBarPreset>(() => {
    const saved = localStorage.getItem('tb_studio_current_preset');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return PRESETS[0];
      }
    }
    return PRESETS[0];
  });

  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [editingWidget, setEditingWidget] = useState<TouchBarWidget | null>(null);
  const [isLibraryOpen, setIsLibraryOpen] = useState<boolean>(false);
  const [isExportOpen, setIsExportOpen] = useState<boolean>(false);
  const [targetControlStrip, setTargetControlStrip] = useState<boolean>(false);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('tb_studio_current_preset', JSON.stringify(currentPreset));
  }, [currentPreset]);

  // Handle widget updates
  const handleUpdateWidget = (updatedWidget: TouchBarWidget) => {
    const inMain = currentPreset.widgets.some(w => w.id === updatedWidget.id);
    if (inMain) {
      setCurrentPreset(prev => ({
        ...prev,
        widgets: prev.widgets.map(w => w.id === updatedWidget.id ? updatedWidget : w)
      }));
    } else {
      setCurrentPreset(prev => ({
        ...prev,
        controlStripWidgets: prev.controlStripWidgets.map(w => w.id === updatedWidget.id ? updatedWidget : w)
      }));
    }
  };

  const handleRemoveWidget = (widgetId: string, isControlStrip: boolean) => {
    if (soundEnabled) audioEngine.playTapticClick('medium');
    if (isControlStrip) {
      setCurrentPreset(prev => ({
        ...prev,
        controlStripWidgets: prev.controlStripWidgets.filter(w => w.id !== widgetId)
      }));
    } else {
      setCurrentPreset(prev => ({
        ...prev,
        widgets: prev.widgets.filter(w => w.id !== widgetId)
      }));
    }
  };

  const handleReorderWidgets = (startIndex: number, endIndex: number, isControlStrip: boolean) => {
    if (soundEnabled) audioEngine.playTapticClick('subtle');
    if (isControlStrip) {
      const list = [...currentPreset.controlStripWidgets];
      const [removed] = list.splice(startIndex, 1);
      list.splice(endIndex, 0, removed);
      setCurrentPreset(prev => ({ ...prev, controlStripWidgets: list }));
    } else {
      const list = [...currentPreset.widgets];
      const [removed] = list.splice(startIndex, 1);
      list.splice(endIndex, 0, removed);
      setCurrentPreset(prev => ({ ...prev, widgets: list }));
    }
  };

  const handleAddWidget = (widget: TouchBarWidget, isControlStrip: boolean) => {
    if (soundEnabled) audioEngine.playTapticClick('heavy');
    if (isControlStrip) {
      setCurrentPreset(prev => ({
        ...prev,
        controlStripWidgets: [...prev.controlStripWidgets, widget]
      }));
    } else {
      setCurrentPreset(prev => ({
        ...prev,
        widgets: [...prev.widgets, widget]
      }));
    }
  };

  const handleOpenLibrary = (isControlStrip: boolean = false) => {
    setTargetControlStrip(isControlStrip);
    setIsLibraryOpen(true);
  };

  const handleResetPreset = () => {
    const original = PRESETS.find(p => p.id === currentPreset.id) || PRESETS[0];
    setCurrentPreset(JSON.parse(JSON.stringify(original)));
    if (soundEnabled) audioEngine.playTapticClick('medium');
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#F5F5F7] flex flex-col font-sans selection:bg-[#007AFF] selection:text-white">
      
      {/* Top Navigation & Actions */}
      <Header
        currentPreset={currentPreset}
        onSelectPreset={(preset) => setCurrentPreset(JSON.parse(JSON.stringify(preset)))}
        onOpenExportModal={() => setIsExportOpen(true)}
        onOpenWidgetLibrary={() => handleOpenLibrary(false)}
        soundEnabled={soundEnabled}
        onToggleSound={() => {
          const nextState = !soundEnabled;
          setSoundEnabled(nextState);
          audioEngine.setSoundEnabled(nextState);
        }}
        onResetPreset={handleResetPreset}
      />

      {/* Main Studio Canvas */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col items-center gap-6">
        
        {/* Preset Description Hero Tagline with Bold Typography */}
        <div className="w-full max-w-6xl flex flex-wrap items-center justify-between gap-3 bg-[#141416] p-4 sm:p-5 rounded-2xl border border-[#2C2C2E] text-xs shadow-lg">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center">
              <Laptop className="w-4 h-4 stroke-[2.5]" />
            </span>
            <div>
              <span className="font-extrabold text-[#F5F5F7] text-sm tracking-tight">{currentPreset.name}</span>
              <span className="text-[#8E8E93] ml-2 font-medium">— {currentPreset.description}</span>
            </div>
          </div>
          <button
            onClick={() => setIsExportOpen(true)}
            className="text-blue-400 hover:text-blue-300 font-extrabold text-xs flex items-center gap-1.5 transition uppercase tracking-wider group"
          >
            <span>View Native Swift & Setup</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Live TouchBar Hardware Simulator & Interactive Canvas */}
        <TouchBarCanvas
          preset={currentPreset}
          onUpdateWidget={handleUpdateWidget}
          onRemoveWidget={handleRemoveWidget}
          onReorderWidgets={handleReorderWidgets}
          onSelectWidgetForEdit={(w) => setEditingWidget(w)}
          onAddWidgetClick={(isCtrl) => handleOpenLibrary(isCtrl)}
          soundEnabled={soundEnabled}
        />

        {/* Real-time M1 System Overhead & Resource Monitor */}
        <PerformanceMonitor preset={currentPreset} />

        {/* Quick Tweaker, ESC & Theme Controls */}
        <QuickTweakerPanel
          preset={currentPreset}
          onUpdatePreset={setCurrentPreset}
          onSelectWidgetForEdit={(w) => setEditingWidget(w)}
        />

        {/* M1 Technical & Offline Architecture Footnote */}
        <div className="w-full max-w-6xl bg-[#141416]/80 rounded-2xl p-4 sm:p-5 border border-[#2C2C2E] text-xs text-[#8E8E93] flex flex-wrap items-center justify-between gap-3 font-medium">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 stroke-[2.5]" />
            <span>Built for MacBook Pro M1 (16GB RAM) • AppKit <code className="text-[#F5F5F7] font-mono font-bold bg-[#1C1C1E] px-1.5 py-0.5 rounded border border-[#2C2C2E]">NSTouchBar</code> native integration • Zero background daemon battery drain</span>
          </div>
          <span className="font-mono font-bold text-[11px] text-[#636366] uppercase tracking-wider">macOS Sonoma / Ventura / Monterey</span>
        </div>

      </main>

      {/* Widget Editor Modal */}
      {editingWidget && (
        <WidgetEditorModal
          widget={editingWidget}
          onSave={handleUpdateWidget}
          onClose={() => setEditingWidget(null)}
        />
      )}

      {/* Widget Library Drawer */}
      <WidgetLibraryDrawer
        isOpen={isLibraryOpen}
        onClose={() => setIsLibraryOpen(false)}
        onAddWidget={handleAddWidget}
        targetControlStrip={targetControlStrip}
      />

      {/* Export & Installation Modal */}
      {isExportOpen && (
        <ExportModal
          preset={currentPreset}
          onClose={() => setIsExportOpen(false)}
        />
      )}

    </div>
  );
}
