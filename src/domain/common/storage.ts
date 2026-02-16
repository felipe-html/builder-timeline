import { storageKeyBase, storageKeyVersion } from "./constants";

export function saveOnStorage(key: string, value: any) {
  const storageKey = `${storageKeyBase}-${storageKeyVersion}-${key}`;

  localStorage.setItem(storageKey, JSON.stringify(value));
}

export function getFromStorage<T>(key: string): T | null {
  const storageKey = `${storageKeyBase}-${storageKeyVersion}-${key}`;
  const value = localStorage.getItem(storageKey);
  return value ? (JSON.parse(value) as T) : null;
}

export function removeFromStorage(key: string) {
  const storageKey = `${storageKeyBase}-${storageKeyVersion}-${key}`;
  localStorage.removeItem(storageKey);
}

export function clearStorage() {
  localStorage.clear();
}
