import React, { useState, useEffect, useRef } from 'react';
import { 
  Cpu, HardDrive, BatteryCharging, Thermometer, Volume2, Sun, Mic, MicOff,
  Moon, LayoutGrid, Music2, SkipBack, Play, Pause, SkipForward,
  GitBranch, Globe, Container, CornerUpLeft, Crop, Cat, Terminal,
  Smile, Activity, Eye, Timer, ClipboardList, ChevronRight, ChevronLeft,
  Settings2, Plus, Trash2, ArrowLeftRight, Check, Sparkles, VolumeX, MoveLeft, MoveRight,
  SlidersHorizontal, Download, FileCode, X, Zap
} from 'lucide-react';
import { TouchBarWidget, TouchBarPreset } from '../types';
import { audioEngine } from '../utils/audio';
import { NyanCatSprite } from './NyanCatSprite';

interface TouchBarCanvasProps {
  preset: TouchBarPreset;
  onUpdateWidget: (widget: TouchBarWidget) => void;
  onRemoveWidget: (id: string, isControlStrip: boolean) => void;
  onReorderWidgets: (startIndex: number, endIndex: number, isControlStrip: boolean) => void;
  onSelectWidgetForEdit: (widget: TouchBarWidget) => void;
  onAddWidgetClick: (isControlStrip?: boolean) => void;
  onOpenExportModal?: () => void;
  soundEnabled: boolean;
}

// Icon mapping helper
const renderIcon = (iconName?: string, className: string = 'w-4 h-4') => {
  if (!iconName) return null;
  const icons: Record<string, React.ReactNode> = {
    Cpu: <Cpu className={className} />,
    HardDrive: <HardDrive className={className} />,
    BatteryCharging: <BatteryCharging className={className} />,
    Thermometer: <Thermometer className={className} />,
    Volume2: <Volume2 className={className} />,
    Sun: <Sun className={className} />,
    Mic: <Mic className={className} />,
    MicOff: <MicOff className={className} />,
    Moon: <Moon className={className} />,
    LayoutGrid: <LayoutGrid className={className} />,
    Music2: <Music2 className={className} />,
    SkipBack: <SkipBack className={className} />,
    Play: <Play className={className} />,
    Pause: <Pause className={className} />,
    SkipForward: <SkipForward className={className} />,
    GitBranch: <GitBranch className={className} />,
    Globe: <Globe className={className} />,
    Container: <Container className={className} />,
    CornerUpLeft: <CornerUpLeft className={className} />,
    Crop: <Crop className={className} />,
    Cat: <Cat className={className} />,
    Terminal: <Terminal className={className} />,
    Smile: <Smile className={className} />,
    Activity: <Activity className={className} />,
    Eye: <Eye className={className} />,
    Timer: <Timer className={className} />,
    ClipboardList: <ClipboardList className={className} />,
    Sparkles: <Sparkles className={className} />
  };
  return icons[iconName] || <span className="text-xs">{iconName}</span>;
};

export const TouchBarCanvas: React.FC<TouchBarCanvasProps> = ({
  preset,
  onUpdateWidget,
  onRemoveWidget,
  onReorderWidgets,
  onSelectWidgetForEdit,
  onAddWidgetClick,
  onOpenExportModal,
  soundEnabled
}) => {
  const [controlStripExpanded, setControlStripExpanded] = useState(true);
  const [activeActionId, setActiveActionId] = useState<string | null>(null);
  const [actionLog, setActionLog] = useState<string>('Ready • Tap any widget to test interactive feedback');
  const [isManageMode, setIsManageMode] = useState<boolean>(false);
  const [mediaPlaying, setMediaPlaying] = useState<boolean>(true);
  const [micMuted, setMicMuted] = useState<boolean>(false);
  const [dndActive, setDndActive] = useState<boolean>(false);

  // Animation frame ticks
  const [tick, setTick] = useState<number>(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setTick(prev => (prev + 1) % 1000);
    }, 60);
    return () => clearInterval(interval);
  }, []);

  const totalWidgetCount = preset.widgets.length + (controlStripExpanded ? preset.controlStripWidgets.length : 0);

  // Handle widget removal with audio feedback and log
  const handleRemove = (id: string, isControlStrip: boolean, title?: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (soundEnabled) audioEngine.playTapticClick('heavy');
    onRemoveWidget(id, isControlStrip);
    setActionLog(`[Removed Item] "${title || id}" was deleted from TouchBar`);
  };

  // Handle widget tap
  const handleWidgetClick = (widget: TouchBarWidget, isControlStrip: boolean, e: React.MouseEvent) => {
    e.stopPropagation();

    if (isManageMode) {
      handleRemove(widget.id, isControlStrip, widget.label || widget.title, e);
      return;
    }

    if (soundEnabled) {
      audioEngine.playTapticClick('medium');
    }

    setActiveActionId(widget.id);
    setTimeout(() => setActiveActionId(null), 400);

    // Specific widget behaviors
    if (widget.id.includes('mic_mute')) {
      setMicMuted(prev => !prev);
      setActionLog(`[AppleScript] Mic input set to ${!micMuted ? '0% (MUTED)' : '75% (LIVE)'}`);
      return;
    }

    if (widget.id.includes('media_play_pause')) {
      setMediaPlaying(prev => !prev);
      if (soundEnabled) audioEngine.playTapticClick('heavy');
      setActionLog(`[Spotify/Music] Playback toggled to: ${!mediaPlaying ? 'PLAYING' : 'PAUSED'}`);
      return;
    }

    if (widget.id.includes('do_not_disturb')) {
      setDndActive(prev => !prev);
      setActionLog(`[Shortcuts] Focus Mode toggled to: ${!dndActive ? 'ON (DND)' : 'OFF'}`);
      return;
    }

    if (widget.type === 'animation') {
      if (soundEnabled) audioEngine.playRetroChirp();
      setActionLog(`[Animation] Tapped ${widget.title}! Reaction triggered.`);
      return;
    }

    if (widget.actionType === 'shell_script') {
      setActionLog(`[zsh exec] ${widget.actionScript || 'Executed shell process'}`);
    } else if (widget.actionType === 'applescript') {
      setActionLog(`[osascript] ${widget.actionScript || 'Executed AppleScript'}`);
    } else if (widget.actionType === 'open_url') {
      setActionLog(`[Browser] Open URL -> ${widget.openTarget}`);
    } else if (widget.actionType === 'open_app') {
      setActionLog(`[macOS AppKit] Launch /System/Applications/${widget.openTarget}.app`);
    } else if (widget.actionType === 'keystroke') {
      setActionLog(`[CoreGraphics] Injected key event: ${widget.shortcutKeys?.join('+') || 'ESC'}`);
    } else {
      setActionLog(`[TouchBar Event] Triggered: ${widget.title}`);
    }
  };

  const handleSliderChange = (widget: TouchBarWidget, newValue: number) => {
    if (soundEnabled && Math.abs((widget.sliderConfig?.currentValue ?? 0) - newValue) >= 4) {
      audioEngine.playSliderTick();
    }
    const updated = {
      ...widget,
      sliderConfig: {
        ...widget.sliderConfig!,
        currentValue: newValue
      }
    };
    onUpdateWidget(updated);
    setActionLog(`[Slider ${widget.sliderConfig?.targetProperty}] Value set to ${newValue}${widget.sliderConfig?.unit || '%'}`);
  };

  return (
    <div className="w-full flex flex-col items-center gap-4">
      {/* Outer Laptop Chassis Top Bar Frame */}
      <div className="w-full max-w-6xl bg-[#141416] rounded-2xl p-4 sm:p-6 border border-[#2C2C2E] shadow-2xl backdrop-blur-xl">
        
        {/* Chassis Title & Hardware Specs with Manage Items Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-[#2C2C2E] text-xs">
          <div className="flex items-center gap-2.5">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10B981]" />
            <span className="font-extrabold text-[#F5F5F7] tracking-tight">MacBook Pro 13" M1 Hardware Simulator</span>
            <span className="bg-[#1C1C1E] text-[#8E8E93] px-2 py-0.5 rounded font-mono font-bold border border-[#2C2C2E]">2170 × 60 Retina OLED</span>
          </div>
          
          <div className="flex items-center gap-2.5">
            {/* Manage / Remove Mode Toggle */}
            <button
              onClick={() => {
                if (soundEnabled) audioEngine.playTapticClick('subtle');
                setIsManageMode(prev => !prev);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-extrabold flex items-center gap-1.5 transition border ${
                isManageMode
                  ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 shadow-sm animate-pulse'
                  : 'bg-[#1C1C1E] text-[#8E8E93] hover:text-[#F5F5F7] border-[#2C2C2E]'
              }`}
              title={isManageMode ? "Click to exit remove mode" : "Click to enable direct item removal on simulator"}
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{isManageMode ? 'Done Removing' : 'Remove Items Mode'}</span>
              {isManageMode && <span className="w-2 h-2 rounded-full bg-rose-500" />}
            </button>

            <span className="hidden sm:inline text-[#8E8E93] font-medium">•</span>
            <span className="hidden sm:inline bg-emerald-950/80 text-emerald-400 border border-emerald-800/50 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider text-[10px]">100% Offline</span>
          </div>
        </div>

        {/* Physical TouchBar Bezel Housing */}
        <div className="relative w-full bg-black rounded-xl p-1.5 sm:p-2 border-2 border-[#1C1C1E] shadow-inner overflow-hidden select-none">
          
          {/* Glass reflection top highlight */}
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />

          {/* Active OLED Bar Strip */}
          <div 
            id="touchbar-oled-strip"
            className="w-full h-14 bg-[#0A0A0C] rounded-lg flex items-center px-1.5 gap-1.5 overflow-x-auto scrollbar-none relative border border-[#1A1A1E]"
            style={{ minWidth: '760px' }}
          >
            
            {/* ESC Key Area (M1 Style Physical / Left Virtual Pad) */}
            {preset.hasEscKey && (
              <button
                onClick={(e) => {
                  if (soundEnabled) audioEngine.playTapticClick('heavy');
                  setActionLog('[Key Injection] ESC (Key code 53) dispatched');
                }}
                title="Physical/Virtual Escape Key"
                className="h-11 px-4 bg-[#1C1C1E] hover:bg-[#2C2C2E] active:bg-rose-900/60 active:scale-95 text-[#F5F5F7] hover:text-white rounded-md font-mono text-xs font-black border border-[#2C2C2E] flex items-center justify-center transition-all duration-100 shrink-0 shadow-sm uppercase tracking-wider"
              >
                {preset.escKeyConfig?.label || 'ESC'}
              </button>
            )}

            {/* Separator Line */}
            <div className="h-7 w-[1px] bg-[#2C2C2E] shrink-0 mx-0.5" />

            {/* Main Dynamic Widgets Region */}
            <div className="flex items-center gap-1.5 flex-1 min-w-0 overflow-x-auto scrollbar-none py-1">
              {preset.widgets.length === 0 && (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#8E8E93] italic">No main widgets.</span>
                  <button 
                    onClick={() => onAddWidgetClick(false)}
                    className="h-9 px-3 border border-dashed border-[#3A3A3C] text-blue-400 hover:text-blue-300 hover:border-blue-500 rounded-md text-xs font-bold flex items-center gap-1.5 transition"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[3]" />
                    <span>Add Widget</span>
                  </button>
                </div>
              )}

              {preset.widgets.map((widget, index) => {
                const isTapped = activeActionId === widget.id;

                return (
                  <div
                    key={widget.id}
                    className={`relative group shrink-0 flex items-center transition-transform ${
                      isManageMode ? 'animate-pulse ring-1 ring-rose-500/50 rounded-md' : ''
                    }`}
                    style={{
                      width: widget.widthMode === 'fixed' && widget.widthPx ? `${widget.widthPx}px` : undefined,
                      flexGrow: widget.widthMode === 'flex' ? 1 : 0
                    }}
                  >
                    {/* Direct Quick Delete Badge when in Manage Mode */}
                    {isManageMode && (
                      <button
                        onClick={(e) => handleRemove(widget.id, false, widget.label || widget.title, e)}
                        className="absolute -top-2 -right-2 z-40 bg-rose-600 hover:bg-rose-500 text-white rounded-full w-5 h-5 flex items-center justify-center shadow-lg border border-black text-[10px] font-black transition-transform hover:scale-110 active:scale-95"
                        title="Click to remove this widget"
                      >
                        <X className="w-3.5 h-3.5 stroke-[3]" />
                      </button>
                    )}

                    {/* Hover Controls for Quick Actions */}
                    {!isManageMode && (
                      <div className="absolute -top-7 left-1/2 -translate-x-1/2 hidden group-hover:flex items-center gap-1 bg-[#1C1C1E]/95 border border-[#3A3A3C] px-2 py-0.5 rounded-lg text-[10px] text-[#F5F5F7] font-bold z-30 shadow-xl whitespace-nowrap">
                        {index > 0 && (
                          <button
                            onClick={() => onReorderWidgets(index, index - 1, false)}
                            className="hover:text-emerald-400 p-0.5"
                            title="Move Left"
                          >
                            <MoveLeft className="w-3 h-3" />
                          </button>
                        )}
                        <button
                          onClick={() => onSelectWidgetForEdit(widget)}
                          className="hover:text-blue-400 p-0.5 flex items-center gap-1"
                          title="Configure widget"
                        >
                          <Settings2 className="w-3 h-3" />
                          <span>Edit</span>
                        </button>
                        {index < preset.widgets.length - 1 && (
                          <button
                            onClick={() => onReorderWidgets(index, index + 1, false)}
                            className="hover:text-emerald-400 p-0.5"
                            title="Move Right"
                          >
                            <MoveRight className="w-3 h-3" />
                          </button>
                        )}
                        <button
                          onClick={(e) => handleRemove(widget.id, false, widget.label || widget.title, e)}
                          className="hover:text-rose-400 p-0.5 ml-1 text-rose-500 flex items-center gap-0.5 font-extrabold"
                          title="Remove item from simulator"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Delete</span>
                        </button>
                      </div>
                    )}

                    {/* Render Widget Type */}
                    {widget.type === 'slider' ? (
                      /* Slider Widget */
                      <div 
                        className="h-11 px-3 bg-[#161618] rounded-md border border-[#2C2C2E] flex items-center gap-2.5 w-full transition select-none"
                      >
                        <div className="text-[#8E8E93] shrink-0">
                          {renderIcon(widget.icon, 'w-3.5 h-3.5')}
                        </div>
                        <input
                          type="range"
                          min={widget.sliderConfig?.min ?? 0}
                          max={widget.sliderConfig?.max ?? 100}
                          step={widget.sliderConfig?.step ?? 1}
                          value={widget.sliderConfig?.currentValue ?? 50}
                          onChange={(e) => handleSliderChange(widget, Number(e.target.value))}
                          className="w-full h-1.5 bg-[#2C2C2E] rounded-lg appearance-none cursor-pointer accent-[#007AFF]"
                        />
                        <span className="text-[10px] font-mono font-bold text-[#8E8E93] shrink-0 w-8 text-right">
                          {widget.sliderConfig?.currentValue ?? 50}{widget.sliderConfig?.unit || '%'}
                        </span>
                      </div>
                    ) : widget.type === 'animation' ? (
                      /* Animation Widget */
                      <div
                        onClick={(e) => handleWidgetClick(widget, false, e)}
                        className={`h-11 px-2 rounded-md border border-[#2C2C2E] flex items-center justify-center overflow-hidden cursor-pointer transition-all duration-100 w-full relative ${
                          isTapped ? 'scale-95 ring-2 ring-emerald-500' : ''
                        }`}
                        style={{ backgroundColor: widget.backgroundColor || '#001A33' }}
                      >
                        {/* Authentic Pixel-Art Nyan Cat Runner */}
                        {widget.animationType === 'nyan_cat' && (
                          <div className="w-full flex items-center relative overflow-hidden h-full bg-[#003366]">
                            {/* Animated Background Star Sparkles */}
                            <div className="absolute inset-0 pointer-events-none">
                              {[
                                { x: 15, y: 3, size: 2, phase: 0 },
                                { x: 45, y: 18, size: 3, phase: 1 },
                                { x: 80, y: 6, size: 2, phase: 2 },
                                { x: 115, y: 22, size: 3, phase: 3 },
                                { x: 140, y: 8, size: 2, phase: 1 }
                              ].map((star, i) => {
                                const opacity = Math.sin((tick * 0.3) + star.phase) > 0 ? 1 : 0.2;
                                return (
                                  <div
                                    key={i}
                                    className="absolute bg-white transition-opacity duration-75"
                                    style={{
                                      left: `${star.x}px`,
                                      top: `${star.y}px`,
                                      width: `${star.size}px`,
                                      height: `${star.size}px`,
                                      opacity
                                    }}
                                  />
                                );
                              })}
                            </div>

                            {/* Authentic 6-Band Waving Rainbow Ribbon Trail */}
                            {(() => {
                              const catPos = ((tick * 2.5) % 110) + 15;
                              return (
                                <>
                                  <div 
                                    className="h-5 flex flex-col justify-between absolute left-0 overflow-hidden"
                                    style={{ width: `${catPos + 4}px` }}
                                  >
                                    {[
                                      { color: '#FF0000', label: 'red' },
                                      { color: '#FF9900', label: 'orange' },
                                      { color: '#FFFF00', label: 'yellow' },
                                      { color: '#33FF00', label: 'green' },
                                      { color: '#0099FF', label: 'blue' },
                                      { color: '#6633FF', label: 'purple' }
                                    ].map((band, bandIdx) => (
                                      <div
                                        key={bandIdx}
                                        className="h-[3px] w-full"
                                        style={{
                                          backgroundColor: band.color,
                                          transform: `translateY(${Math.sin((tick * 0.4) + bandIdx) * 1}px)`
                                        }}
                                      />
                                    ))}
                                  </div>

                                  {/* Authentic Pixel-Art Nyan Cat Character Sprite */}
                                  <div 
                                    className="absolute transition-transform duration-75 flex items-center z-10"
                                    style={{ left: `${catPos}px` }}
                                  >
                                    <NyanCatSprite tick={tick} />
                                  </div>
                                </>
                              );
                            })()}
                          </div>
                        )}

                        {widget.animationType === 'matrix_rain' && (
                          <div className="w-full h-full flex items-center justify-around font-mono text-[9px] font-bold text-emerald-400 overflow-hidden opacity-90">
                            <span className="animate-pulse">01</span>
                            <span className="text-emerald-200">ﾊ</span>
                            <span className="animate-bounce">7F</span>
                            <span>ﾐ</span>
                            <span className="text-emerald-500">9A</span>
                          </div>
                        )}

                        {widget.animationType === 'virtual_pet' && (
                          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-amber-300">
                            <span className="text-base">{tick % 4 === 0 ? '🦖' : '🦕'}</span>
                            <span className="text-[10px] text-[#8E8E93]">{tick % 2 === 0 ? 'nom nom' : 'zZz'}</span>
                          </div>
                        )}

                        {widget.animationType === 'audio_spectrum' && (
                          <div className="w-full h-full flex items-end justify-center gap-1 py-1">
                            {[12, 24, 32, 16, 28, 36, 20, 14, 30].map((h, i) => {
                              const dynamicHeight = Math.max(4, Math.sin((tick * 0.2) + i) * 16 + 18);
                              return (
                                <div
                                  key={i}
                                  className="w-1.5 rounded-t bg-gradient-to-t from-blue-600 to-purple-400 transition-all duration-75"
                                  style={{ height: `${dynamicHeight}px` }}
                                />
                              );
                            })}
                          </div>
                        )}

                        {widget.animationType === 'knight_rider' && (
                          <div className="w-full h-full flex items-center justify-center relative bg-black">
                            <div 
                              className="w-5 h-2 rounded-full bg-red-600 shadow-[0_0_8px_#ff0000] absolute transition-all duration-75"
                              style={{ 
                                left: `${Math.abs(Math.sin(tick * 0.15) * 80) + 10}%` 
                              }}
                            />
                          </div>
                        )}
                      </div>
                    ) : widget.type === 'gauge' ? (
                      /* Gauge Metric Widget */
                      <button
                        onClick={(e) => handleWidgetClick(widget, false, e)}
                        className={`h-11 px-3 rounded-md border border-[#2C2C2E] flex items-center gap-2 cursor-pointer transition-all duration-100 w-full ${
                          isTapped ? 'scale-95 bg-[#2C2C2E]' : 'bg-[#161618] hover:bg-[#1F1F22]'
                        }`}
                        style={{ borderColor: widget.accentColor ? `${widget.accentColor}44` : undefined }}
                      >
                        <div style={{ color: widget.textColor || '#30d158' }}>
                          {renderIcon(widget.icon, 'w-3.5 h-3.5')}
                        </div>
                        <div className="flex flex-col text-left">
                          <span className="text-xs font-mono font-bold leading-none tracking-tight" style={{ color: widget.textColor || '#ffffff' }}>
                            {widget.label || widget.title}
                          </span>
                          {widget.badge && (
                            <span className="text-[9px] text-[#8E8E93] font-mono font-bold mt-0.5 uppercase tracking-wider">
                              {widget.badge}
                            </span>
                          )}
                        </div>
                      </button>
                    ) : (
                      /* Standard Button / Custom Control Widget */
                      <button
                        onClick={(e) => handleWidgetClick(widget, false, e)}
                        className={`h-11 px-3.5 rounded-md border border-[#2C2C2E] flex items-center justify-center gap-1.5 cursor-pointer transition-all duration-100 whitespace-nowrap text-xs font-bold tracking-tight ${
                          isTapped ? 'scale-95 brightness-125' : 'hover:brightness-110 active:scale-95'
                        }`}
                        style={{
                          backgroundColor: widget.id.includes('mic_mute') 
                            ? (micMuted ? '#2C2C2E' : '#FF3B30') 
                            : (widget.backgroundColor || '#1C1C1E'),
                          color: widget.textColor || '#FFFFFF'
                        }}
                      >
                        {widget.id.includes('mic_mute') ? (
                          micMuted ? <MicOff className="w-3.5 h-3.5 text-[#8E8E93]" /> : <Mic className="w-3.5 h-3.5 text-white animate-pulse" />
                        ) : (
                          renderIcon(widget.icon, 'w-3.5 h-3.5')
                        )}
                        <span>
                          {widget.id.includes('mic_mute') ? (micMuted ? 'Muted' : 'Mic Live') : (widget.label || widget.title)}
                        </span>
                        {widget.badge && (
                          <span className="bg-black/40 text-[9px] px-1.5 py-0.5 rounded font-mono font-bold text-[#8E8E93] uppercase">
                            {widget.badge}
                          </span>
                        )}
                      </button>
                    )}
                  </div>
                );
              })}

              {/* Add Button Inside Bar */}
              <button
                onClick={() => onAddWidgetClick(false)}
                className="h-11 w-9 bg-[#1C1C1E] hover:bg-[#2C2C2E] border border-[#2C2C2E] text-[#8E8E93] hover:text-[#F5F5F7] rounded-md flex items-center justify-center transition shrink-0"
                title="Add custom widget to bar"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>

            {/* Control Strip Expand / Collapse Toggle Chevron */}
            <button
              onClick={() => {
                if (soundEnabled) audioEngine.playTapticClick('subtle');
                setControlStripExpanded(prev => !prev);
              }}
              title={controlStripExpanded ? "Collapse Control Strip" : "Expand Control Strip"}
              className="h-11 px-1.5 bg-[#1C1C1E] hover:bg-[#2C2C2E] text-[#8E8E93] hover:text-[#F5F5F7] rounded-md flex items-center justify-center shrink-0 border border-[#2C2C2E] transition"
            >
              {controlStripExpanded ? <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" /> : <ChevronLeft className="w-3.5 h-3.5 stroke-[2.5]" />}
            </button>

            {/* Control Strip Region (Right Side Native Dock) */}
            {controlStripExpanded && (
              <div className="flex items-center gap-1.5 shrink-0 bg-[#000000]/80 p-0.5 rounded-md border border-[#1C1C1E]">
                {preset.controlStripWidgets.map((widget, index) => (
                  <div key={widget.id} className="relative group shrink-0">
                    {/* Direct Quick Delete Badge when in Manage Mode */}
                    {isManageMode && (
                      <button
                        onClick={(e) => handleRemove(widget.id, true, widget.label || widget.title, e)}
                        className="absolute -top-2 -right-2 z-40 bg-rose-600 hover:bg-rose-500 text-white rounded-full w-5 h-5 flex items-center justify-center shadow-lg border border-black text-[10px] font-black transition-transform hover:scale-110 active:scale-95"
                        title="Remove from control strip"
                      >
                        <X className="w-3.5 h-3.5 stroke-[3]" />
                      </button>
                    )}

                    {/* Hover menu for Control Strip */}
                    {!isManageMode && (
                      <div className="absolute -top-7 right-0 hidden group-hover:flex items-center gap-1 bg-[#1C1C1E]/95 border border-[#3A3A3C] px-2 py-0.5 rounded-lg text-[10px] text-[#F5F5F7] font-bold z-30 shadow-xl whitespace-nowrap">
                        <button
                          onClick={() => onSelectWidgetForEdit(widget)}
                          className="hover:text-blue-400 p-0.5"
                          title="Edit widget"
                        >
                          <Settings2 className="w-3 h-3" />
                        </button>
                        <button
                          onClick={(e) => handleRemove(widget.id, true, widget.label || widget.title, e)}
                          className="hover:text-rose-400 p-0.5 text-rose-500"
                          title="Remove item"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    )}

                    {widget.type === 'slider' ? (
                      <div className="h-11 px-2.5 bg-[#161618] rounded-md border border-[#2C2C2E] flex items-center gap-2 w-32">
                        {renderIcon(widget.icon, 'w-3 h-3 text-[#8E8E93]')}
                        <input
                          type="range"
                          min={widget.sliderConfig?.min ?? 0}
                          max={widget.sliderConfig?.max ?? 100}
                          value={widget.sliderConfig?.currentValue ?? 50}
                          onChange={(e) => handleSliderChange(widget, Number(e.target.value))}
                          className="w-full h-1.5 bg-[#2C2C2E] rounded appearance-none accent-[#007AFF] cursor-pointer"
                        />
                      </div>
                    ) : (
                      <button
                        onClick={(e) => handleWidgetClick(widget, true, e)}
                        className="h-11 px-3 bg-[#1C1C1E] hover:bg-[#2C2C2E] active:scale-95 text-[#F5F5F7] rounded-md border border-[#2C2C2E] flex items-center gap-1.5 text-xs font-mono font-bold transition"
                      >
                        {renderIcon(widget.icon, 'w-3.5 h-3.5')}
                        <span>{widget.label || widget.title}</span>
                      </button>
                    )}
                  </div>
                ))}

                <button
                  onClick={() => onAddWidgetClick(true)}
                  className="h-11 w-7 bg-[#1C1C1E] hover:bg-[#2C2C2E] text-[#8E8E93] hover:text-[#F5F5F7] rounded flex items-center justify-center text-xs transition"
                  title="Add to Control Strip"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                </button>
              </div>
            )}

          </div>
        </div>

        {/* Live Simulator Console & Action Log */}
        <div className="mt-3.5 flex items-center justify-between text-xs text-[#8E8E93] bg-[#0D0D0D] px-3.5 py-2.5 rounded-xl border border-[#2C2C2E] font-mono font-medium">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-emerald-400 font-extrabold tracking-wider">● SIMULATOR:</span>
            <span className="truncate text-[#F5F5F7] font-semibold">{actionLog}</span>
          </div>
          <span className="text-[10px] text-[#636366] font-bold uppercase tracking-wider shrink-0">Haptics: {soundEnabled ? 'ON' : 'MUTED'}</span>
        </div>

      </div>

      {/* Prominent Action Bar: "Generate New Files with Current Setup" */}
      {onOpenExportModal && (
        <div className="w-full max-w-6xl bg-gradient-to-r from-[#141416] via-[#1A1A1E] to-[#141416] p-4 rounded-2xl border border-[#2C2C2E] flex flex-wrap items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Zap className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-extrabold text-[#F5F5F7]">Configuration Ready ({totalWidgetCount} Items Active)</h3>
                <span className="text-[10px] bg-emerald-950 text-emerald-400 font-mono font-bold px-2 py-0.5 rounded border border-emerald-800/40">
                  Swift AppKit • MTMR • BTT
                </span>
              </div>
              <p className="text-xs text-[#8E8E93] font-medium">
                Generate and download updated code files matching your latest simulator modifications
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => onAddWidgetClick(false)}
              className="px-3.5 py-2.5 rounded-xl bg-[#1C1C1E] hover:bg-[#2C2C2E] text-[#F5F5F7] text-xs font-bold flex items-center gap-1.5 transition border border-[#2C2C2E]"
            >
              <Plus className="w-4 h-4 text-blue-400 stroke-[3]" />
              <span>Add Widget</span>
            </button>

            <button
              onClick={onOpenExportModal}
              className="px-5 py-2.5 rounded-xl bg-[#007AFF] hover:bg-[#0066D6] text-white text-xs font-black flex items-center gap-2 transition shadow-lg shadow-blue-500/25 active:scale-95"
            >
              <FileCode className="w-4 h-4 stroke-[2.5]" />
              <span>Generate New Files with this Configuration</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

