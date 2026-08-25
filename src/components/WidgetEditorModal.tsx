import React, { useState } from 'react';
import { 
  X, Save, Play, Terminal, Code2, Sparkles, Layers, Sliders, Palette, Clock, Check, Trash2
} from 'lucide-react';
import { TouchBarWidget, WidgetActionType } from '../types';

interface WidgetEditorModalProps {
  widget: TouchBarWidget;
  onSave: (updated: TouchBarWidget) => void;
  onDelete?: (widgetId: string) => void;
  onClose: () => void;
}

export const WidgetEditorModal: React.FC<WidgetEditorModalProps> = ({
  widget,
  onSave,
  onDelete,
  onClose
}) => {
  const [formData, setFormData] = useState<TouchBarWidget>({ ...widget });
  const [testOutput, setTestOutput] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'general' | 'action' | 'style' | 'advanced'>('general');

  const handleTestScript = () => {
    if (formData.actionType === 'shell_script') {
      setTestOutput(`$ /bin/zsh -c "${formData.actionScript || ''}"\n[Process completed with exit code 0]\nSimulated output: OK`);
    } else if (formData.actionType === 'applescript') {
      setTestOutput(`$ osascript -e '${formData.actionScript || ''}'\nResult: true`);
    } else if (formData.actionType === 'open_url') {
      setTestOutput(`Launching default browser with: ${formData.openTarget}`);
    } else {
      setTestOutput(`Triggered action: ${formData.actionType}`);
    }
  };

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  const handleDelete = () => {
    if (onDelete) {
      onDelete(formData.id);
    }
    onClose();
  };


  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#141416] border border-[#2C2C2E] w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#2C2C2E] flex items-center justify-between bg-[#0D0D0D]">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <Sliders className="w-4 h-4 stroke-[2.5]" />
            </span>
            <div>
              <h2 className="text-base font-extrabold text-[#F5F5F7] tracking-tight">Configure TouchBar Widget</h2>
              <p className="text-xs text-[#8E8E93] font-mono">ID: {formData.id}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#8E8E93] hover:text-white p-1.5 rounded-lg hover:bg-[#1C1C1E] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation with Bold Typography */}
        <div className="flex border-b border-[#2C2C2E] px-6 bg-[#0D0D0D]/60 text-xs font-bold text-[#8E8E93]">
          <button
            onClick={() => setActiveTab('general')}
            className={`py-3 px-4 border-b-2 transition ${
              activeTab === 'general' ? 'border-[#007AFF] text-[#007AFF] font-black' : 'border-transparent hover:text-[#F5F5F7]'
            }`}
          >
            General & Layout
          </button>
          <button
            onClick={() => setActiveTab('action')}
            className={`py-3 px-4 border-b-2 transition ${
              activeTab === 'action' ? 'border-[#007AFF] text-[#007AFF] font-black' : 'border-transparent hover:text-[#F5F5F7]'
            }`}
          >
            Action & Automation
          </button>
          <button
            onClick={() => setActiveTab('style')}
            className={`py-3 px-4 border-b-2 transition ${
              activeTab === 'style' ? 'border-[#007AFF] text-[#007AFF] font-black' : 'border-transparent hover:text-[#F5F5F7]'
            }`}
          >
            Color & Typography
          </button>
          <button
            onClick={() => setActiveTab('advanced')}
            className={`py-3 px-4 border-b-2 transition ${
              activeTab === 'advanced' ? 'border-[#007AFF] text-[#007AFF] font-black' : 'border-transparent hover:text-[#F5F5F7]'
            }`}
          >
            Dynamic Polling
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs">
          {activeTab === 'general' && (
            <div className="space-y-4">
              <div>
                <label className="block text-[#F5F5F7] font-bold uppercase tracking-wider text-[11px] mb-1.5">Widget Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-[#0D0D0D] border border-[#2C2C2E] rounded-xl px-3.5 py-2.5 text-[#F5F5F7] font-medium focus:outline-none focus:border-[#007AFF]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#F5F5F7] font-bold uppercase tracking-wider text-[11px] mb-1.5">Display Label</label>
                  <input
                    type="text"
                    value={formData.label || ''}
                    onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                    placeholder="e.g. CPU 24%"
                    className="w-full bg-[#0D0D0D] border border-[#2C2C2E] rounded-xl px-3.5 py-2.5 text-[#F5F5F7] font-medium focus:outline-none focus:border-[#007AFF]"
                  />
                </div>
                <div>
                  <label className="block text-[#F5F5F7] font-bold uppercase tracking-wider text-[11px] mb-1.5">Badge Text (Optional)</label>
                  <input
                    type="text"
                    value={formData.badge || ''}
                    onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                    placeholder="e.g. M1"
                    className="w-full bg-[#0D0D0D] border border-[#2C2C2E] rounded-xl px-3.5 py-2.5 text-[#F5F5F7] font-medium focus:outline-none focus:border-[#007AFF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#F5F5F7] font-bold uppercase tracking-wider text-[11px] mb-1.5">Icon (Lucide name)</label>
                  <input
                    type="text"
                    value={formData.icon || ''}
                    onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                    placeholder="Cpu, HardDrive, Music2, Terminal..."
                    className="w-full bg-[#0D0D0D] border border-[#2C2C2E] rounded-xl px-3.5 py-2.5 text-[#F5F5F7] font-medium focus:outline-none focus:border-[#007AFF]"
                  />
                </div>
                <div>
                  <label className="block text-[#F5F5F7] font-bold uppercase tracking-wider text-[11px] mb-1.5">Width Mode</label>
                  <select
                    value={formData.widthMode}
                    onChange={(e) => setFormData({ ...formData, widthMode: e.target.value as 'fit' | 'fixed' | 'flex' })}
                    className="w-full bg-[#0D0D0D] border border-[#2C2C2E] rounded-xl px-3.5 py-2.5 text-[#F5F5F7] font-bold focus:outline-none focus:border-[#007AFF]"
                  >
                    <option value="fit">Fit Content</option>
                    <option value="fixed">Fixed Width (Pixels)</option>
                    <option value="flex">Flex Grow (Expand)</option>
                  </select>
                </div>
              </div>

              {formData.widthMode === 'fixed' && (
                <div>
                  <label className="block text-[#F5F5F7] font-bold uppercase tracking-wider text-[11px] mb-1.5">Fixed Width: {formData.widthPx || 100}px</label>
                  <input
                    type="range"
                    min="40"
                    max="300"
                    step="5"
                    value={formData.widthPx || 100}
                    onChange={(e) => setFormData({ ...formData, widthPx: Number(e.target.value) })}
                    className="w-full bg-[#0D0D0D] accent-[#007AFF]"
                  />
                </div>
              )}
            </div>
          )}

          {activeTab === 'action' && (
            <div className="space-y-4">
              <div>
                <label className="block text-[#F5F5F7] font-bold uppercase tracking-wider text-[11px] mb-1.5">Action Type</label>
                <select
                  value={formData.actionType}
                  onChange={(e) => setFormData({ ...formData, actionType: e.target.value as WidgetActionType })}
                  className="w-full bg-[#0D0D0D] border border-[#2C2C2E] rounded-xl px-3.5 py-2.5 text-[#F5F5F7] font-bold focus:outline-none focus:border-[#007AFF]"
                >
                  <option value="shell_script">Shell Script (/bin/zsh)</option>
                  <option value="applescript">AppleScript (osascript)</option>
                  <option value="open_app">Open macOS Application</option>
                  <option value="open_url">Open URL in Browser</option>
                  <option value="keystroke">Inject Keystroke / Shortcut</option>
                  <option value="toggle_control">Toggle State (e.g. Mic / DND)</option>
                </select>
              </div>

              {(formData.actionType === 'shell_script' || formData.actionType === 'applescript') && (
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-[#F5F5F7] font-bold uppercase tracking-wider text-[11px]">Script Code</label>
                    <button
                      onClick={handleTestScript}
                      className="text-blue-400 hover:text-blue-300 flex items-center gap-1 font-mono font-bold text-[11px]"
                    >
                      <Play className="w-3 h-3 stroke-[2.5]" />
                      <span>Test Run</span>
                    </button>
                  </div>
                  <textarea
                    rows={4}
                    value={formData.actionScript || ''}
                    onChange={(e) => setFormData({ ...formData, actionScript: e.target.value })}
                    placeholder={formData.actionType === 'shell_script' ? 'echo "Hello from M1 TouchBar"' : 'tell application "Spotify" to playpause'}
                    className="w-full bg-[#0D0D0D] border border-[#2C2C2E] rounded-xl p-3 text-[#F5F5F7] font-mono text-xs focus:outline-none focus:border-[#007AFF]"
                  />
                </div>
              )}

              {formData.actionType === 'open_app' && (
                <div>
                  <label className="block text-[#F5F5F7] font-bold uppercase tracking-wider text-[11px] mb-1.5">App Name</label>
                  <input
                    type="text"
                    value={formData.openTarget || ''}
                    onChange={(e) => setFormData({ ...formData, openTarget: e.target.value })}
                    placeholder="Terminal, Spotify, Activity Monitor, Docker Desktop..."
                    className="w-full bg-[#0D0D0D] border border-[#2C2C2E] rounded-xl px-3.5 py-2.5 text-[#F5F5F7] font-medium focus:outline-none focus:border-[#007AFF]"
                  />
                </div>
              )}

              {formData.actionType === 'open_url' && (
                <div>
                  <label className="block text-[#F5F5F7] font-bold uppercase tracking-wider text-[11px] mb-1.5">URL Target</label>
                  <input
                    type="text"
                    value={formData.openTarget || ''}
                    onChange={(e) => setFormData({ ...formData, openTarget: e.target.value })}
                    placeholder="http://localhost:3000 or https://github.com"
                    className="w-full bg-[#0D0D0D] border border-[#2C2C2E] rounded-xl px-3.5 py-2.5 text-[#F5F5F7] font-medium focus:outline-none focus:border-[#007AFF]"
                  />
                </div>
              )}

              {testOutput && (
                <div className="bg-black p-3.5 rounded-xl border border-[#2C2C2E] font-mono text-[11px] text-emerald-400 whitespace-pre-wrap font-medium">
                  {testOutput}
                </div>
              )}
            </div>
          )}

          {activeTab === 'style' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#F5F5F7] font-bold uppercase tracking-wider text-[11px] mb-1.5">Background Color</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={formData.backgroundColor || '#1c1c1e'}
                      onChange={(e) => setFormData({ ...formData, backgroundColor: e.target.value })}
                      className="w-10 h-10 rounded-xl bg-[#0D0D0D] border border-[#2C2C2E] cursor-pointer"
                    />
                    <input
                      type="text"
                      value={formData.backgroundColor || '#1c1c1e'}
                      onChange={(e) => setFormData({ ...formData, backgroundColor: e.target.value })}
                      className="w-full bg-[#0D0D0D] border border-[#2C2C2E] rounded-xl px-3.5 py-2 text-[#F5F5F7] font-mono font-bold"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[#F5F5F7] font-bold uppercase tracking-wider text-[11px] mb-1.5">Text Color</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={formData.textColor || '#ffffff'}
                      onChange={(e) => setFormData({ ...formData, textColor: e.target.value })}
                      className="w-10 h-10 rounded-xl bg-[#0D0D0D] border border-[#2C2C2E] cursor-pointer"
                    />
                    <input
                      type="text"
                      value={formData.textColor || '#ffffff'}
                      onChange={(e) => setFormData({ ...formData, textColor: e.target.value })}
                      className="w-full bg-[#0D0D0D] border border-[#2C2C2E] rounded-xl px-3.5 py-2 text-[#F5F5F7] font-mono font-bold"
                    />
                  </div>
                </div>
              </div>

              {/* Color Presets */}
              <div>
                <label className="block text-[#F5F5F7] font-bold uppercase tracking-wider text-[11px] mb-2">Palette Quick Presets</label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: 'OLED Matte', bg: '#1c1c1e', text: '#f2f2f7' },
                    { label: 'Matrix Green', bg: '#041f0f', text: '#30d158' },
                    { label: 'Cyber Blue', bg: '#061c33', text: '#0a84ff' },
                    { label: 'Retro Amber', bg: '#261a00', text: '#ffd60a' },
                    { label: 'Warning Red', bg: '#330a08', text: '#ff453a' },
                    { label: 'Synth Purple', bg: '#200833', text: '#bf5af2' }
                  ].map((preset, idx) => (
                    <button
                      key={idx}
                      onClick={() => setFormData({ ...formData, backgroundColor: preset.bg, textColor: preset.text })}
                      className="px-3 py-1.5 rounded-xl border border-[#2C2C2E] text-[11px] font-bold flex items-center gap-1.5 hover:border-stone-500 transition"
                      style={{ backgroundColor: preset.bg, color: preset.text }}
                    >
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: preset.text }} />
                      <span>{preset.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'advanced' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-[#0D0D0D] rounded-xl border border-[#2C2C2E]">
                <div>
                  <h3 className="font-extrabold text-[#F5F5F7]">Dynamic Polling Engine</h3>
                  <p className="text-[11px] text-[#8E8E93]">Regularly executes script to update widget label live</p>
                </div>
                <input
                  type="checkbox"
                  checked={formData.isDynamic}
                  onChange={(e) => setFormData({ ...formData, isDynamic: e.target.checked })}
                  className="w-4 h-4 accent-[#007AFF] rounded"
                />
              </div>

              {formData.isDynamic && (
                <>
                  <div>
                    <label className="block text-[#F5F5F7] font-bold uppercase tracking-wider text-[11px] mb-1.5">
                      Refresh Interval: {formData.pollIntervalSec || 5}s (Higher = Lower M1 Overhead)
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="60"
                      step="1"
                      value={formData.pollIntervalSec || 5}
                      onChange={(e) => setFormData({ ...formData, pollIntervalSec: Number(e.target.value) })}
                      className="w-full bg-[#0D0D0D] accent-[#007AFF]"
                    />
                  </div>

                  <div>
                    <label className="block text-[#F5F5F7] font-bold uppercase tracking-wider text-[11px] mb-1.5">Dynamic Output Script</label>
                    <textarea
                      rows={3}
                      value={formData.dynamicScript || ''}
                      onChange={(e) => setFormData({ ...formData, dynamicScript: e.target.value })}
                      placeholder='top -l 1 | awk "/CPU usage/ {print $3}"'
                      className="w-full bg-[#0D0D0D] border border-[#2C2C2E] rounded-xl p-3 text-[#F5F5F7] font-mono text-xs focus:outline-none focus:border-[#007AFF]"
                    />
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-[#2C2C2E] flex items-center justify-between gap-3 bg-[#0D0D0D]">
          {onDelete ? (
            <button
              onClick={handleDelete}
              className="px-3.5 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 transition text-xs font-bold flex items-center gap-1.5"
            >
              <Trash2 className="w-4 h-4" />
              <span>Delete Widget</span>
            </button>
          ) : <div />}

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#2C2C2E] text-[#8E8E93] hover:text-white hover:bg-[#1C1C1E] transition text-xs font-bold"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2 rounded-xl bg-[#007AFF] hover:bg-[#0066D6] text-white font-extrabold flex items-center gap-1.5 transition text-xs shadow-md shadow-blue-500/20 active:scale-95"
            >
              <Check className="w-4 h-4 stroke-[2.5]" />
              <span>Apply Changes</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
