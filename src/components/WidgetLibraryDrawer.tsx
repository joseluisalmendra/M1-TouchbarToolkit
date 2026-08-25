import React, { useState } from 'react';
import { 
  X, Plus, Sparkles, Cpu, Music2, Sliders, Terminal, Smile, Timer, Check, Search
} from 'lucide-react';
import { TouchBarWidget, WidgetCategory } from '../types';
import { DEFAULT_WIDGET_LIBRARY } from '../data/defaultWidgets';

interface WidgetLibraryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onAddWidget: (widget: TouchBarWidget, isControlStrip: boolean) => void;
  targetControlStrip: boolean;
}

export const WidgetLibraryDrawer: React.FC<WidgetLibraryDrawerProps> = ({
  isOpen,
  onClose,
  onAddWidget,
  targetControlStrip
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  if (!isOpen) return null;

  const categories = [
    { id: 'all', label: 'All Widgets', icon: Sparkles },
    { id: 'system', label: 'M1 Hardware & Stats', icon: Cpu },
    { id: 'controls', label: 'Sliders & Toggles', icon: Sliders },
    { id: 'media', label: 'Media & Audio', icon: Music2 },
    { id: 'dev', label: 'Developer & Git', icon: Terminal },
    { id: 'animation', label: 'Retro Animations', icon: Smile },
    { id: 'productivity', label: 'Productivity', icon: Timer }
  ];

  const filteredWidgets = DEFAULT_WIDGET_LIBRARY.filter(widget => {
    const matchesCategory = selectedCategory === 'all' || widget.category === selectedCategory;
    const matchesSearch = widget.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (widget.label && widget.label.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          (widget.tooltip && widget.tooltip.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleSelectWidget = (widget: TouchBarWidget) => {
    const freshInstance: TouchBarWidget = {
      ...widget,
      id: `${widget.id}_${Math.random().toString(36).substring(2, 7)}`
    };
    onAddWidget(freshInstance, targetControlStrip);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex justify-end">
      <div className="bg-[#141416] border-l border-[#2C2C2E] w-full max-w-md h-full shadow-2xl flex flex-col">
        
        {/* Header */}
        <div className="p-5 border-b border-[#2C2C2E] flex items-center justify-between bg-[#0D0D0D]">
          <div>
            <h2 className="text-base font-extrabold text-[#F5F5F7] tracking-tight flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-blue-400 stroke-[2.5]" />
              <span>Add TouchBar Widget</span>
            </h2>
            <p className="text-xs text-[#8E8E93] mt-1 font-medium">
              Target: <span className="text-blue-400 font-bold font-mono">{targetControlStrip ? 'Control Strip (Right)' : 'Main TouchBar (Center)'}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-[#8E8E93] hover:text-white p-1.5 rounded-lg hover:bg-[#1C1C1E] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Categories */}
        <div className="p-4 border-b border-[#2C2C2E] space-y-3 bg-[#0D0D0D]/60">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8E8E93]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search CPU, Spotify, Nyan Cat, Sliders..."
              className="w-full bg-[#161618] border border-[#2C2C2E] rounded-xl pl-10 pr-3 py-2.5 text-xs text-[#F5F5F7] font-medium focus:outline-none focus:border-[#007AFF]"
            />
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold uppercase tracking-wider whitespace-nowrap flex items-center gap-1.5 transition ${
                  selectedCategory === cat.id
                    ? 'bg-[#007AFF] text-white shadow-md shadow-blue-500/20'
                    : 'bg-[#161618] text-[#8E8E93] hover:text-[#F5F5F7] border border-[#2C2C2E]'
                }`}
              >
                <cat.icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Widget Grid / List */}
        <div className="flex-1 p-4 overflow-y-auto space-y-2.5">
          {filteredWidgets.map((widget) => (
            <div
              key={widget.id}
              onClick={() => handleSelectWidget(widget)}
              className="p-3.5 bg-[#0D0D0D] hover:bg-[#1C1C1E] border border-[#2C2C2E] hover:border-[#007AFF]/60 rounded-2xl cursor-pointer transition flex items-center justify-between group shadow-sm hover:shadow-md"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#161618] border border-[#2C2C2E] flex items-center justify-center text-blue-400 group-hover:scale-105 transition shrink-0">
                  <Sparkles className="w-4 h-4 stroke-[2.5]" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xs font-extrabold text-[#F5F5F7] group-hover:text-[#007AFF] transition truncate">
                      {widget.title}
                    </h3>
                    <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-[#1C1C1E] text-[#8E8E93] font-mono font-bold border border-[#2C2C2E]">
                      {widget.category}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#8E8E93] truncate mt-0.5">
                    {widget.tooltip || widget.label || 'Interactive TouchBar widget'}
                  </p>
                </div>
              </div>

              <button
                className="w-8 h-8 rounded-xl bg-[#161618] group-hover:bg-[#007AFF] group-hover:text-white text-[#8E8E93] border border-[#2C2C2E] flex items-center justify-center transition shrink-0 ml-2"
                title="Add widget"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          ))}

          {filteredWidgets.length === 0 && (
            <div className="text-center py-12 text-[#8E8E93] text-xs font-medium">
              No widgets found matching your search.
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-4 border-t border-[#2C2C2E] bg-[#0D0D0D] text-[11px] text-[#8E8E93] flex items-center justify-between font-bold">
          <span>All widgets run 100% locally on your M1</span>
          <span className="font-mono text-emerald-400 font-bold uppercase tracking-wider">0% Network</span>
        </div>

      </div>
    </div>
  );
};
