/**
 * Maps room names to image paths using substring matching
 * Priority order: kitchen > dining > living > bedroom
 * Returns null for unknown rooms (fallback to gradient)
 */
export function getRoomImage(roomName: string): string | null {
  const normalized = roomName.toLowerCase().trim();

  // Priority order - first match wins
  if (normalized.includes('kitchen')) return '/images/Kitchen.jpg';
  if (normalized.includes('dining')) return '/images/Dining-Room.jpg';
  if (normalized.includes('living')) return '/images/Living-Room.jpg';
  if (normalized.includes('bedroom')) return '/images/Bedroom.jpg';

  return null;
}
