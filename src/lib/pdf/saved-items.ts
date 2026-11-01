import { SavedItemRecord } from "./types";

const DB_NAME = "IPEazeDB";
const DB_VERSION = 1;
const STORE_NAME = "savedItems";
const LOCAL_STORAGE_KEY = "ipeaze-saved-items-backup";

const DEFAULT_ITEMS: SavedItemRecord[] = [
  {
    id: "saved-item-1",
    name: "Trademark Application Filing (Single Class)",
    description: "Professional fees for Trademark Application Filing in 1 Class under Trade Marks Act, 1999 including drafting TM-A & filing.",
    sac: "998213",
    rate: 4500,
    tax: 18,
  },
  {
    id: "saved-item-2",
    name: "Trademark Objection Reply / Examination Report",
    description: "Legal drafting and filing of comprehensive written response to official examination report / objections.",
    sac: "998213",
    rate: 3000,
    tax: 18,
  },
  {
    id: "saved-item-3",
    name: "Copyright Registration Service",
    description: "Copyright application drafting, filing & processing for artistic, literary, or software work with the Copyright Office.",
    sac: "998213",
    rate: 5500,
    tax: 18,
  },
  {
    id: "saved-item-4",
    name: "Design Registration Application",
    description: "Industrial Design application drafting, representation sheet preparation and filing with Patent Office.",
    sac: "998213",
    rate: 6000,
    tax: 18,
  },
  {
    id: "saved-item-5",
    name: "ISO 9001:2015 Quality Management Certification",
    description: "End-to-end consulting, documentation, audit support and ISO 9001:2015 accreditation certificate.",
    sac: "998311",
    rate: 8000,
    tax: 18,
  },
];

function openDB(): Promise<IDBDatabase | null> {
  if (typeof window === "undefined" || !("indexedDB" in window)) {
    return Promise.resolve(null);
  }

  return new Promise((resolve) => {
    try {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: "id" });
          store.createIndex("name", "name", { unique: false });
        }
      };

      request.onsuccess = (event) => {
        resolve((event.target as IDBOpenDBRequest).result);
      };

      request.onerror = () => {
        resolve(null);
      };
    } catch {
      resolve(null);
    }
  });
}

function getFromLocalStorage(): SavedItemRecord[] {
  if (typeof window === "undefined") return DEFAULT_ITEMS;
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(DEFAULT_ITEMS));
      return DEFAULT_ITEMS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_ITEMS;
  } catch {
    return DEFAULT_ITEMS;
  }
}

function saveToLocalStorage(items: SavedItemRecord[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

export async function getSavedItems(): Promise<SavedItemRecord[]> {
  const db = await openDB();
  if (!db) {
    return getFromLocalStorage();
  }

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();

      req.onsuccess = () => {
        const results = req.result as SavedItemRecord[];
        if (!results || results.length === 0) {
          // Prepopulate with defaults
          const seedTx = db.transaction(STORE_NAME, "readwrite");
          const seedStore = seedTx.objectStore(STORE_NAME);
          DEFAULT_ITEMS.forEach((item) => seedStore.put(item));
          saveToLocalStorage(DEFAULT_ITEMS);
          resolve(DEFAULT_ITEMS);
        } else {
          saveToLocalStorage(results);
          resolve(results);
        }
      };

      req.onerror = () => {
        resolve(getFromLocalStorage());
      };
    } catch {
      resolve(getFromLocalStorage());
    }
  });
}

export async function saveSavedItem(item: Omit<SavedItemRecord, "id"> & { id?: string }): Promise<SavedItemRecord> {
  const normalized: SavedItemRecord = {
    id: item.id || `saved-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: item.name.trim(),
    description: item.description.trim(),
    sac: item.sac.trim() || "998213",
    rate: Math.max(0, Number(item.rate) || 0),
    tax: item.tax !== null && !isNaN(Number(item.tax)) ? Number(item.tax) : 18,
  };

  const current = getFromLocalStorage();
  const existingIdx = current.findIndex((x) => x.id === normalized.id);
  if (existingIdx >= 0) {
    current[existingIdx] = normalized;
  } else {
    current.push(normalized);
  }
  saveToLocalStorage(current);

  const db = await openDB();
  if (db) {
    try {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).put(normalized);
    } catch {
      // Ignore
    }
  }

  return normalized;
}

export async function deleteSavedItem(id: string): Promise<void> {
  const current = getFromLocalStorage().filter((x) => x.id !== id);
  saveToLocalStorage(current);

  const db = await openDB();
  if (db) {
    try {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).delete(id);
    } catch {
      // Ignore
    }
  }
}
