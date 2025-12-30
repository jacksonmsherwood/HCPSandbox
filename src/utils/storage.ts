/**
 * Local Storage utility functions for HCP Sandbox
 * Provides type-safe storage operations with error handling
 */

const STORAGE_PREFIX = 'hcp_sandbox_';

export const storage = {
  /**
   * Get an item from localStorage
   */
  get<T>(key: string, defaultValue?: T): T | null {
    try {
      const item = localStorage.getItem(STORAGE_PREFIX + key);
      return item ? JSON.parse(item) : (defaultValue ?? null);
    } catch (error) {
      console.error(`Error reading from localStorage: ${key}`, error);
      return defaultValue ?? null;
    }
  },

  /**
   * Set an item in localStorage
   */
  set<T>(key: string, value: T): boolean {
    try {
      localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Error writing to localStorage: ${key}`, error);
      return false;
    }
  },

  /**
   * Remove an item from localStorage
   */
  remove(key: string): boolean {
    try {
      localStorage.removeItem(STORAGE_PREFIX + key);
      return true;
    } catch (error) {
      console.error(`Error removing from localStorage: ${key}`, error);
      return false;
    }
  },

  /**
   * Clear all app-specific items from localStorage
   */
  clear(): boolean {
    try {
      const keys = Object.keys(localStorage);
      keys.forEach((key) => {
        if (key.startsWith(STORAGE_PREFIX)) {
          localStorage.removeItem(key);
        }
      });
      return true;
    } catch (error) {
      console.error('Error clearing localStorage', error);
      return false;
    }
  },

  /**
   * Check if a key exists in localStorage
   */
  has(key: string): boolean {
    return localStorage.getItem(STORAGE_PREFIX + key) !== null;
  },
};

export default storage;
