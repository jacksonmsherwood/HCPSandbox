import { useState, useEffect } from 'react';
import type { Room } from '../types';
import type { RoomFormState } from '../types/roomTypes';
import { getDefaultRoomState } from '../types/roomTypes';

interface UseRoomStatesResult {
  roomStates: Record<string, RoomFormState>;
  handleRoomStateChange: (roomId: string, updates: Partial<RoomFormState>) => void;
}

/**
 * Custom hook to manage room form states with auto-sync
 * Initializes missing rooms and prunes removed rooms when selectedRooms changes
 */
export function useRoomStates(selectedRooms: Room[]): UseRoomStatesResult {
  const [roomStates, setRoomStates] = useState<Record<string, RoomFormState>>(() => {
    const initial: Record<string, RoomFormState> = {};
    selectedRooms.forEach((room) => {
      initial[room.id] = getDefaultRoomState();
    });
    return initial;
  });

  // Sync roomStates: init missing rooms, prune removed rooms
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- functional update returns prev when unchanged, no loop risk
    setRoomStates((prev) => {
      const selectedIds = new Set(selectedRooms.map((r) => r.id));
      let changed = false;
      const next: Record<string, RoomFormState> = { ...prev };

      // Init missing rooms
      selectedRooms.forEach((room) => {
        if (!next[room.id]) {
          next[room.id] = getDefaultRoomState();
          changed = true;
        }
      });

      // Prune removed rooms
      Object.keys(next).forEach((id) => {
        if (!selectedIds.has(id)) {
          delete next[id];
          changed = true;
        }
      });

      return changed ? next : prev;
    });
  }, [selectedRooms]);

  const handleRoomStateChange = (roomId: string, updates: Partial<RoomFormState>): void => {
    setRoomStates((prev) => {
      const currentState = prev[roomId] ?? getDefaultRoomState();
      return { ...prev, [roomId]: { ...currentState, ...updates } };
    });
  };

  return { roomStates, handleRoomStateChange };
}
