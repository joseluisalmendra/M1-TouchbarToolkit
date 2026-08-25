import { TouchBarPreset, TouchBarWidget } from '../types';

export function generateMTMRConfig(preset: TouchBarPreset): string {
  const allWidgets = [...preset.widgets, ...preset.controlStripWidgets];

  const mtmrItems = allWidgets.map(widget => {
    const item: Record<string, unknown> = {
      type: 'custom'
    };

    if (widget.type === 'slider') {
      if (widget.sliderConfig?.targetProperty === 'volume') {
        return {
          type: 'volume',
          width: widget.widthPx || 140
        };
      }
      if (widget.sliderConfig?.targetProperty === 'brightness') {
        return {
          type: 'brightness',
          width: widget.widthPx || 140
        };
      }
    }

    if (widget.type === 'animation') {
      if (widget.animationType === 'nyan_cat') {
        return {
          type: 'nyanCat',
          width: widget.widthPx || 140
        };
      }
    }

    // Custom Button / Script widget
    item.title = widget.label || widget.title;
    if (widget.widthPx) {
      item.width = widget.widthPx;
    }
    if (widget.backgroundColor) {
      item.bordered = true;
      item.backgroundColor = widget.backgroundColor;
    }
    if (widget.textColor) {
      item.textColor = widget.textColor;
    }

    // Actions
    if (widget.actionType === 'shell_script' && widget.actionScript) {
      item.action = 'shellScript';
      item.actionArgument = widget.actionScript;
    } else if (widget.actionType === 'applescript' && widget.actionScript) {
      item.action = 'appleScript';
      item.actionArgument = widget.actionScript;
    } else if (widget.actionType === 'open_url' && widget.openTarget) {
      item.action = 'openUrl';
      item.actionArgument = widget.openTarget;
    } else if (widget.actionType === 'open_app' && widget.openTarget) {
      item.action = 'openUrl';
      item.actionArgument = `file:///System/Applications/${widget.openTarget}.app`;
    }

    // Dynamic shell polling
    if (widget.isDynamic && widget.dynamicScript) {
      item.source = {
        shellScript: {
          path: '/bin/zsh',
          args: ['-c', widget.dynamicScript]
        }
      };
      item.refreshInterval = widget.pollIntervalSec || 5;
    }

    return item;
  });

  return JSON.stringify(mtmrItems, null, 2);
}
