import { TouchBarPreset, TouchBarWidget } from '../types';
import { DEFAULT_WIDGET_LIBRARY } from './defaultWidgets';

const getWidget = (id: string, overrides: Partial<TouchBarWidget> = {}): TouchBarWidget => {
  const found = DEFAULT_WIDGET_LIBRARY.find(w => w.id === id);
  if (!found) {
    throw new Error(`Widget ${id} not found`);
  }
  return { ...found, ...overrides, id: `${id}_${Math.random().toString(36).substring(2, 7)}` };
};

export const PRESETS: TouchBarPreset[] = [
  {
    id: 'preset_m1_dev',
    name: 'M1 Silicon Developer',
    description: 'Hardware gauges for M1 cores, 16GB RAM pressure, Git status, Docker containers, Localhost launcher and tactile ESC key.',
    icon: 'Terminal',
    category: 'Developer',
    theme: 'matrix_dark',
    hasEscKey: true,
    escKeyConfig: {
      label: 'ESC',
      action: 'Escape',
      color: '#ff453a'
    },
    widgets: [
      getWidget('vim_escape_physical', { widthPx: 50, label: 'ESC' }),
      getWidget('m1_cpu_cores', { widthPx: 105, label: 'M1 18%' }),
      getWidget('m1_ram_gauge', { widthPx: 110, label: 'RAM 7.2G' }),
      getWidget('git_branch_status', { widthPx: 120, label: 'main • clean' }),
      getWidget('docker_containers_counter', { widthPx: 105, label: 'Docker 4' }),
      getWidget('terminal_localhost_3000', { widthPx: 75, label: ':3000' }),
      getWidget('anim_audio_spectrum', { widthPx: 110 })
    ],
    controlStripWidgets: [
      getWidget('mic_mute_toggle', { widthPx: 75, label: 'Mic' }),
      getWidget('volume_slider', { widthPx: 130 }),
      getWidget('m1_battery_status', { widthPx: 85 })
    ]
  },
  {
    id: 'preset_retro_cyber',
    name: 'Retro 80s Cyber Deck',
    description: 'Nyan Cat rainbow runner, green phosphor Matrix code rain, 8-bit Tamagotchi pet, and glowing Knight Rider sweepers.',
    icon: 'Sparkles',
    category: 'Animations & Fun',
    theme: 'cyberpunk',
    hasEscKey: true,
    escKeyConfig: {
      label: 'SYS_ESC',
      action: 'Escape',
      color: '#00ff66'
    },
    widgets: [
      getWidget('anim_nyan_cat', { widthPx: 150 }),
      getWidget('anim_virtual_pet', { widthPx: 120 }),
      getWidget('anim_matrix_rain', { widthPx: 140 }),
      getWidget('anim_knight_rider', { widthPx: 110 }),
      getWidget('anim_audio_spectrum', { widthPx: 120 })
    ],
    controlStripWidgets: [
      getWidget('brightness_slider', { widthPx: 130 }),
      getWidget('volume_slider', { widthPx: 130 }),
      getWidget('m1_battery_status', { widthPx: 80 })
    ]
  },
  {
    id: 'preset_audiophile_media',
    name: 'Media Studio & Audiophile',
    description: 'Spotify/Apple Music live scrubber, dynamic track marquee, previous/play/next transport controls, and precise volume dial.',
    icon: 'Music2',
    category: 'Media & Audio',
    theme: 'spotify_dark',
    hasEscKey: true,
    escKeyConfig: {
      label: 'ESC',
      action: 'Escape',
      color: '#1db954'
    },
    widgets: [
      getWidget('media_previous', { widthPx: 44 }),
      getWidget('media_play_pause', { widthPx: 48 }),
      getWidget('media_next', { widthPx: 44 }),
      getWidget('spotify_now_playing', { widthPx: 210 }),
      getWidget('anim_audio_spectrum', { widthPx: 130 }),
      getWidget('mic_mute_toggle', { widthPx: 85 })
    ],
    controlStripWidgets: [
      getWidget('volume_slider', { widthPx: 150 }),
      getWidget('m1_temp_monitor', { widthPx: 90 })
    ]
  },
  {
    id: 'preset_productivity_zen',
    name: 'Minimalist Zen Focus',
    description: 'Pomodoro focus timer, distraction-free window snap controls, DND focus switcher, and low-energy battery estimator.',
    icon: 'Compass',
    category: 'Productivity',
    theme: 'minimal_light',
    hasEscKey: true,
    escKeyConfig: {
      label: 'ESC',
      action: 'Escape',
      color: '#ff453a'
    },
    widgets: [
      getWidget('pomodoro_timer', { widthPx: 125, label: '25:00 Focus' }),
      getWidget('do_not_disturb', { widthPx: 80, label: 'Focus' }),
      getWidget('window_manager_tile', { widthPx: 115 }),
      getWidget('quick_screenshot_area', { widthPx: 75 }),
      getWidget('clipboard_history_quick', { widthPx: 95 })
    ],
    controlStripWidgets: [
      getWidget('brightness_slider', { widthPx: 130 }),
      getWidget('volume_slider', { widthPx: 130 }),
      getWidget('m1_battery_status', { widthPx: 85 })
    ]
  }
];
