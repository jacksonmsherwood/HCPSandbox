import type { OptionRoom } from '../types';

/**
 * Derive display title for an option based on its rooms
 * e.g., "Painting Project – Living Room, Bedroom" or "Painting Project – Living Room +2"
 */
export function deriveOptionTitle(base: string, rooms: OptionRoom[]): string {
  if (rooms.length === 0) return base;
  const names = rooms.map((r) => r.name);
  if (names.length <= 2) return `${base} – ${names.join(', ')}`;
  return `${base} – ${names.slice(0, 2).join(', ')} +${names.length - 2}`;
}

/**
 * Derive description for an option based on its rooms
 */
export function deriveOptionDescription(rooms: OptionRoom[]): string {
  if (rooms.length === 0) return 'Start building your painting project.';
  const names = rooms.map((r) => r.name);
  return `Full interior painting of ${names.join(', ')}.`;
}
