/**
 * LocalStorage utility functions
 */

const STORAGE_KEYS = {
  USER: 'grammar-master-user',
  THEME: 'grammar-master-theme',
  PROGRESS: 'grammar-master-progress',
  ATTEMPTS: 'grammar-master-attempts',
} as const;

export function getStorageItem<T>(key: string): T | null {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch {
    return null;
  }
}

export function setStorageItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
}

export function removeStorageItem(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error('Failed to remove from localStorage:', error);
  }
}

export const StorageKeys = STORAGE_KEYS;
