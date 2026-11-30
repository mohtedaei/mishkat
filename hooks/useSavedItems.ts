'use client';

import { useCallback, useSyncExternalStore } from 'react';

interface SavedData {
  platforms: string[];
  lectures: string[];
  scholars: string[];
}

const STORAGE_KEY = 'mishkat-turath-saved-v1';

const DEFAULT_DATA: SavedData = {
  platforms: [],
  lectures: [],
  scholars: [],
};

let cachedRaw: string | null = null;
let cachedParsed: SavedData = DEFAULT_DATA;
const listeners = new Set<() => void>();

function notifyListeners() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener('storage', onStorage);
  };
}

function getSnapshot(): SavedData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedParsed;
    }
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = DEFAULT_DATA;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw) as Partial<SavedData>;
    cachedParsed = {
      platforms: Array.isArray(parsed.platforms) ? parsed.platforms : [],
      lectures: Array.isArray(parsed.lectures) ? parsed.lectures : [],
      scholars: Array.isArray(parsed.scholars) ? parsed.scholars : [],
    };
    return cachedParsed;
  } catch {
    return DEFAULT_DATA;
  }
}

function getServerSnapshot(): SavedData {
  return DEFAULT_DATA;
}

export function useSavedItems() {
  const saved = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const persist = useCallback((next: SavedData) => {
    const serialized = JSON.stringify(next);
    cachedRaw = serialized;
    cachedParsed = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
    } catch {
      // ignore storage errors
    }
    notifyListeners();
  }, []);

  const togglePlatform = useCallback(
    (id: string) => {
      const current = getSnapshot();
      const exists = current.platforms.includes(id);
      const platforms = exists
        ? current.platforms.filter((item) => item !== id)
        : [...current.platforms, id];
      persist({ ...current, platforms });
    },
    [persist]
  );

  const toggleLecture = useCallback(
    (id: string) => {
      const current = getSnapshot();
      const exists = current.lectures.includes(id);
      const lectures = exists
        ? current.lectures.filter((item) => item !== id)
        : [...current.lectures, id];
      persist({ ...current, lectures });
    },
    [persist]
  );

  const toggleScholar = useCallback(
    (id: string) => {
      const current = getSnapshot();
      const exists = current.scholars.includes(id);
      const scholars = exists
        ? current.scholars.filter((item) => item !== id)
        : [...current.scholars, id];
      persist({ ...current, scholars });
    },
    [persist]
  );

  return {
    saved,
    togglePlatform,
    toggleLecture,
    toggleScholar,
    totalCount: saved.platforms.length + saved.lectures.length + saved.scholars.length,
  };
}
