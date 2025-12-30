const DEFAULT_ROOM_IMAGE = '/images/paintbrush-icon.png';

/**
 * Maps room names to image paths using substring matching
 * Priority order: kitchen > dining > living > bedroom
 * Returns default image for unknown rooms
 */
export function getRoomImage(roomName: string): string {
  const normalized = roomName.toLowerCase().trim();

  // Priority order - first match wins
  if (normalized.includes('kitchen')) return '/images/Kitchen.jpg';
  if (normalized.includes('dining')) return '/images/Dining-Room.jpg';
  if (normalized.includes('living')) return '/images/Living-Room.jpg';
  if (normalized.includes('bedroom')) return '/images/Bedroom.jpg';

  return DEFAULT_ROOM_IMAGE;
}

/**
 * Get the first room's image from a list of room names
 */
export function getFirstRoomImage(roomNames: string[]): string {
  if (roomNames.length === 0) return DEFAULT_ROOM_IMAGE;
  return getRoomImage(roomNames[0]);
}

/**
 * Get images for all rooms (for hero collage)
 * Returns array of image paths matching the room names
 */
export function getRoomImages(roomNames: string[]): string[] {
  if (roomNames.length === 0) return [DEFAULT_ROOM_IMAGE];
  return roomNames.map(getRoomImage);
}
