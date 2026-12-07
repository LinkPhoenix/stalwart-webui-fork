/*
 * SPDX-FileCopyrightText: 2020 Stalwart Labs LLC <hello@stalw.art>
 *
 * SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-SEL
 */

import { create } from 'zustand';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';

export type Theme = 'light' | 'dark';
export type ColorTheme = 'default' | 'stalwart' | 'ocean' | 'forest' | 'violet' | 'rose' | 'amber' | 'teal';
export type Radius = 'rounded' | 'square';
export type ListDensity = 'comfortable' | 'compact';

interface UIState {
  theme: Theme;
  themeChoice: Theme | null;
  cookieNotice: string | null;
  colorTheme: ColorTheme;
  radius: Radius;
  listDensity: ListDensity;
  listPageSize: number;
  sidebarOpen: boolean;
  activeSection: string;

  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  applyDefaultScheme: (theme: Theme) => void;
  setColorTheme: (colorTheme: ColorTheme) => void;
  setRadius: (radius: Radius) => void;
  setListDensity: (listDensity: ListDensity) => void;
  setListPageSize: (pageSize: number) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setActiveSection: (section: string) => void;
}

interface PersistedUI {
  theme?: Theme;
  cookieNotice?: string;
  colorTheme?: ColorTheme;
  radius?: Radius;
  listDensity?: ListDensity;
  listPageSize?: number;
}

function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark';
}

export function persistedUI(
  state: Pick<UIState, 'themeChoice' | 'cookieNotice' | 'colorTheme' | 'radius' | 'listDensity' | 'listPageSize'>,
): PersistedUI {
  const out: PersistedUI = {};
  if (state.themeChoice) out.theme = state.themeChoice;
  if (state.cookieNotice) out.cookieNotice = state.cookieNotice;
  if (state.colorTheme) out.colorTheme = state.colorTheme;
  if (state.radius) out.radius = state.radius;
  if (state.listDensity) out.listDensity = state.listDensity;
  if (typeof state.listPageSize === 'number') out.listPageSize = state.listPageSize;
  return out;
}

export function mergePersistedUI<T extends UIState>(persisted: unknown, current: T): T {
  const p = typeof persisted === 'object' && persisted !== null ? (persisted as Record<string, unknown>) : {};
  const choice = isTheme(p.theme) ? p.theme : null;
  return {
    ...current,
    themeChoice: choice,
    theme: choice ?? current.theme,
    cookieNotice: typeof p.cookieNotice === 'string' ? p.cookieNotice : null,
    colorTheme: (p.colorTheme as ColorTheme) ?? current.colorTheme,
    radius: (p.radius as Radius) ?? current.radius,
    listDensity: (p.listDensity as ListDensity) ?? current.listDensity,
    listPageSize: typeof p.listPageSize === 'number' ? p.listPageSize : current.listPageSize,
  };
}

const BRAND_SCHEME_KEY = 'stalwart-brand-scheme';

function storedBrandScheme(): Theme | null {
  try {
    const value = localStorage.getItem(BRAND_SCHEME_KEY);
    return isTheme(value) ? value : null;
  } catch {
    return null;
  }
}

export function systemTheme(): Theme {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export function rememberBrandScheme(scheme: Theme | null) {
  try {
    if (scheme) localStorage.setItem(BRAND_SCHEME_KEY, scheme);
    else localStorage.removeItem(BRAND_SCHEME_KEY);
  } catch {
    return;
  }
}

function stateOf(entry: unknown): Record<string, unknown> {
  if (typeof entry !== 'object' || entry === null) return {};
  const state = (entry as { state?: unknown }).state;
  return typeof state === 'object' && state !== null ? (state as Record<string, unknown>) : {};
}

export function mergeStoredUI(stored: string | null, next: string): string {
  let previous: unknown;
  try {
    previous = stored ? JSON.parse(stored) : null;
  } catch {
    previous = null;
  }
  const entry = JSON.parse(next) as Record<string, unknown>;
  const kept = stateOf(previous);
  const state = stateOf(entry);
  const merged: Record<string, unknown> = { ...kept, ...state };
  if (typeof kept.cookieNotice === 'string') merged.cookieNotice = kept.cookieNotice;
  return JSON.stringify({ ...entry, state: merged });
}

const sharedStorage: StateStorage = {
  getItem: (name) => localStorage.getItem(name),
  setItem: (name, value) => localStorage.setItem(name, mergeStoredUI(localStorage.getItem(name), value)),
  removeItem: (name) => localStorage.removeItem(name),
};

function applyThemeClass(theme: Theme) {
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}

function applyColorThemeAttribute(colorTheme: ColorTheme) {
  // The neutral "Default" theme is defined directly on :root/.dark, so it needs no attribute.
  if (colorTheme === 'default') {
    document.documentElement.removeAttribute('data-theme');
  } else {
    document.documentElement.dataset.theme = colorTheme;
  }
}

function applyRadiusAttribute(radius: Radius) {
  document.documentElement.dataset.radius = radius;
}

function applyListDensityAttribute(listDensity: ListDensity) {
  document.documentElement.dataset.listDensity = listDensity;
}

export const COLOR_THEMES: { value: ColorTheme; labelKey: string; fallback: string; swatch: string }[] = [
  {
    value: 'default',
    labelKey: 'appearance.theme.default',
    fallback: 'Default',
    swatch: 'linear-gradient(135deg, oklch(0.205 0.017 285.823) 50%, oklch(0.92 0.007 285.823) 50%)',
  },
  {
    value: 'stalwart',
    labelKey: 'appearance.theme.stalwart',
    fallback: 'Stalwart',
    swatch: 'oklch(0.586 0.207 14.6)',
  },
  { value: 'ocean', labelKey: 'appearance.theme.ocean', fallback: 'Ocean', swatch: 'oklch(0.546 0.215 262.9)' },
  { value: 'forest', labelKey: 'appearance.theme.forest', fallback: 'Forest', swatch: 'oklch(0.527 0.137 150.1)' },
  { value: 'violet', labelKey: 'appearance.theme.violet', fallback: 'Violet', swatch: 'oklch(0.541 0.281 293)' },
  { value: 'rose', labelKey: 'appearance.theme.rose', fallback: 'Rose', swatch: 'oklch(0.577 0.245 12)' },
  { value: 'amber', labelKey: 'appearance.theme.amber', fallback: 'Amber', swatch: 'oklch(0.65 0.16 70)' },
  { value: 'teal', labelKey: 'appearance.theme.teal', fallback: 'Teal', swatch: 'oklch(0.55 0.13 195)' },
];

export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      // Dark is the default when the user has not chosen a theme yet.
      theme: storedBrandScheme() ?? 'dark',
      themeChoice: null,
      cookieNotice: null,
      colorTheme: 'default',
      radius: 'rounded',
      listDensity: 'comfortable',
      listPageSize: 25,
      sidebarOpen: typeof window !== 'undefined' ? (window.matchMedia?.('(min-width: 768px)').matches ?? true) : true,
      activeSection: '',

      toggleTheme: () => {
        const next = get().theme === 'light' ? 'dark' : 'light';
        applyThemeClass(next);
        set({ theme: next, themeChoice: next });
      },

      setTheme: (theme) => {
        applyThemeClass(theme);
        set({ theme, themeChoice: theme });
      },

      applyDefaultScheme: (theme) => {
        if (get().themeChoice || get().theme === theme) return;
        applyThemeClass(theme);
        set({ theme });
      },

      setColorTheme: (colorTheme) => {
        applyColorThemeAttribute(colorTheme);
        set({ colorTheme });
      },

      setRadius: (radius) => {
        applyRadiusAttribute(radius);
        set({ radius });
      },

      setListDensity: (listDensity) => {
        applyListDensityAttribute(listDensity);
        set({ listDensity });
      },

      setListPageSize: (listPageSize) => set({ listPageSize }),

      toggleSidebar: () => {
        set({ sidebarOpen: !get().sidebarOpen });
      },

      setSidebarOpen: (open) => {
        set({ sidebarOpen: open });
      },

      setActiveSection: (section) => {
        set({ activeSection: section });
      },
    }),
    {
      name: 'stalwart-ui',
      storage: createJSONStorage(() => sharedStorage),
      partialize: (state) => persistedUI(state),
      merge: (persisted, current) => mergePersistedUI(persisted, current),
      onRehydrateStorage: () => {
        return (state) => {
          if (state) {
            applyThemeClass(state.theme);
            applyColorThemeAttribute(state.colorTheme ?? 'default');
            applyRadiusAttribute(state.radius ?? 'rounded');
            applyListDensityAttribute(state.listDensity ?? 'comfortable');
          }
        };
      },
    },
  ),
);
