import { windows, type Tone, type WindowId } from './model';
export function toggleWindow(selected: WindowId[], id: WindowId): WindowId[] {
  return selected.includes(id) ? selected.filter(item => item !== id) : windows.filter(w => w.id === id || selected.includes(w.id)).map(w => w.id);
}
export function toneFromDarkness(value: number): Tone {
  const darkness = Math.max(0, Math.min(95, Math.round(Number.isFinite(value) ? value : 0)));
  return darkness === 0 ? 'yok' : ('v' + (100 - darkness)) as Tone;
}
export function darknessFromTone(tone: Tone): number { return tone === 'yok' ? 0 : 100 - Number(tone.slice(1)); }
export function tintOpacity(tone: Tone, original = false): number { return original ? 0 : darknessFromTone(tone) / 100 * .85; }
export function applyTone(params: URLSearchParams, selected: WindowId[], tone: Tone): URLSearchParams {
  const next = new URLSearchParams(params);
  for (const w of windows) if (selected.includes(w.id)) next.set(w.id, tone);
  return next;
}
