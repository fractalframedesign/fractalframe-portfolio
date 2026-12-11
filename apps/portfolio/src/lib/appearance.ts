/**
 * Site-wide Appearance settings (the panel on the right edge).
 * Each choice is saved in the visitor's browser and written to <html> as a
 * data attribute (data-look, data-font, data-contrast, data-bg).
 * The styles for every value live in `(site)/appearance.css`.
 * Light and Dark stay with next-themes, so drawing mode keeps working.
 */

export const APPEARANCE_STORAGE_KEY = 'appearance';

export const LOOKS = [
  { value: 'studio', label: 'Studio' },
  { value: 'standard', label: 'Standard' },
  { value: 'glass', label: 'Glass' },
] as const;

export const FONTS = [
  { value: 'sans', label: 'Inter' },
  { value: 'serif', label: 'Serif' },
  { value: 'mono', label: 'Mono' },
] as const;

export const CONTRASTS = [
  { value: 'default', label: 'Default' },
  { value: 'high', label: 'High' },
] as const;

/** `tone` says which mode a background is drawn for. Picking one switches to it. */
export const BACKGROUNDS = [
  { value: 'plain', label: 'Plain', tone: 'any', swatch: 'bg-background' },
  { value: 'dawn', label: 'Dawn', tone: 'light', swatch: 'bg-(image:--appearance-dawn)' },
  { value: 'lagoon', label: 'Lagoon', tone: 'light', swatch: 'bg-(image:--appearance-lagoon)' },
  { value: 'dusk', label: 'Dusk', tone: 'light', swatch: 'bg-(image:--appearance-dusk)' },
  { value: 'mist', label: 'Mist', tone: 'light', swatch: 'bg-(image:--appearance-mist)' },
  { value: 'meadow', label: 'Meadow', tone: 'light', swatch: 'bg-(image:--appearance-meadow)' },
  { value: 'sand', label: 'Sand', tone: 'light', swatch: 'bg-(image:--appearance-sand)' },
  { value: 'night', label: 'Night', tone: 'dark', swatch: 'bg-(image:--appearance-night)' },
  { value: 'aurora', label: 'Aurora', tone: 'dark', swatch: 'bg-(image:--appearance-aurora)' },
  { value: 'ember', label: 'Ember', tone: 'dark', swatch: 'bg-(image:--appearance-ember)' },
] as const;

export type Appearance = {
  look: (typeof LOOKS)[number]['value'];
  font: (typeof FONTS)[number]['value'];
  contrast: (typeof CONTRASTS)[number]['value'];
  bg: (typeof BACKGROUNDS)[number]['value'];
};

export const DEFAULT_APPEARANCE: Appearance = {
  look: 'standard',
  font: 'sans',
  contrast: 'default',
  bg: 'plain',
};

const KEYS = Object.keys(DEFAULT_APPEARANCE) as (keyof Appearance)[];

/** Writes the choices onto <html>. Defaults are removed so the page stays as built. */
export function applyAppearance(appearance: Appearance) {
  const root = document.documentElement;
  delete root.dataset.accent;
  for (const key of KEYS) {
    if (appearance[key] === DEFAULT_APPEARANCE[key]) delete root.dataset[key];
    else root.dataset[key] = appearance[key];
  }
}

export function readAppearance(): Appearance {
  try {
    const saved = JSON.parse(localStorage.getItem(APPEARANCE_STORAGE_KEY) ?? '{}');
    delete saved.accent;
    return { ...DEFAULT_APPEARANCE, ...saved };
  } catch {
    return DEFAULT_APPEARANCE;
  }
}

export function saveAppearance(appearance: Appearance) {
  try {
    localStorage.setItem(APPEARANCE_STORAGE_KEY, JSON.stringify(appearance));
  } catch {
    // Storage blocked: the choice lasts until the page is reloaded
  }
}

/** Runs in <head> before the page paints, so a saved look never flashes in late */
export const APPEARANCE_SCRIPT = `try{var a=JSON.parse(localStorage.getItem('${APPEARANCE_STORAGE_KEY}')||'{}'),d=${JSON.stringify(DEFAULT_APPEARANCE)},r=document.documentElement;delete r.dataset.accent;delete a.accent;for(var k in d){if(a[k]&&a[k]!==d[k])r.dataset[k]=a[k]}}catch(e){}`;
