export type WidgetCategory = 'system' | 'media' | 'dev' | 'shortcuts' | 'animation' | 'controls' | 'productivity';

export type WidgetActionType = 
  | 'shell_script' 
  | 'applescript' 
  | 'shortcuts'
  | 'keystroke' 
  | 'open_app' 
  | 'open_url' 
  | 'toggle_control' 
  | 'slider_change' 
  | 'workflow';

export interface WorkflowStep {
  id: string;
  name: string;
  type: 'shell' | 'applescript' | 'delay' | 'notify' | 'keystroke';
  payload: string;
  delayMs?: number;
}

export interface TouchBarWidget {
  id: string;
  title: string;
  category: WidgetCategory;
  type: 'button' | 'slider' | 'animation' | 'gauge' | 'text' | 'group' | 'segmented';
  icon?: string; // Lucide icon name or emoji
  label?: string;
  badge?: string;
  tooltip?: string;
  
  // Layout & Sizing
  widthMode: 'fit' | 'fixed' | 'flex';
  widthPx?: number; // In TouchBar virtual pixels (typically 40 to 300)
  align?: 'left' | 'center' | 'right';
  
  // Visual Styling
  backgroundColor?: string;
  textColor?: string;
  accentColor?: string;
  isTransparent?: boolean;
  hasBorder?: boolean;
  
  // Actions
  actionType: WidgetActionType;
  actionScript?: string;
  alternateScript?: string; // For toggle states (e.g. mute/unmute)
  shortcutKeys?: string[]; // e.g. ['cmd', 'shift', '4']
  openTarget?: string; // App name or URL
  workflowSteps?: WorkflowStep[];
  
  // Dynamic State / Polling
  isDynamic: boolean;
  pollIntervalSec?: number; // e.g. 1, 5, 30
  dynamicScript?: string; // Script that returns the string to display
  
  // Custom metadata for special widgets
  animationType?: 'nyan_cat' | 'matrix_rain' | 'virtual_pet' | 'knight_rider' | 'audio_spectrum' | 'pacman' | 'particles';
  sliderConfig?: {
    min: number;
    max: number;
    step: number;
    currentValue: number;
    unit?: string;
    targetProperty: 'volume' | 'brightness' | 'media_scrub' | 'custom';
    onSlideScript?: string;
  };
  gaugeConfig?: {
    metric: 'cpu' | 'ram' | 'battery' | 'disk' | 'network' | 'temp';
    currentValue: number;
    maxValue: number;
    unit: string;
  };
  
  // Active runtime state (simulator only)
  simulatedState?: {
    isActive?: boolean;
    currentLabel?: string;
    currentValue?: number;
    isExecuting?: boolean;
    lastOutput?: string;
  };
}

export interface TouchBarPreset {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  theme: string;
  widgets: TouchBarWidget[];
  controlStripWidgets: TouchBarWidget[];
  hasEscKey: boolean;
  escKeyConfig?: {
    label: string;
    action: string;
    color: string;
  };
}

export type ExportFormat = 'swift' | 'mtmr' | 'btt' | 'script';
