import type { Grade, Subject } from '../data/types'
import type { Band, BenchmarkResult } from './benchmark'

export type HistoryEntry = {
  id: string
  date: string
  grade: Grade
  subject: Subject
  score: number
  band: Band
  correct: number
  total: number
  /** Present only for MAP-style tests; older entries are SOL benchmarks. */
  mode?: 'map'
  rit?: number
}

/**
 * Everything lives in IndexedDB, keyed by history entry id: small summaries in the
 * `history` store (read on every home-page load) and full results with every
 * question and answer in `results`. Older versions kept summaries in localStorage;
 * any found there are moved into IndexedDB when the database opens.
 */
const DB_NAME = 'brightsteps'
const DB_VERSION = 2
const HISTORY = 'history'
const RESULTS = 'results'
const LEGACY_KEY = 'brightsteps.history.v1'
export const MAX_ENTRIES = 50

function isEntry(value: unknown): value is HistoryEntry {
  if (typeof value !== 'object' || value === null) return false
  const entry = value as Record<string, unknown>
  return (
    typeof entry.id === 'string' &&
    typeof entry.date === 'string' &&
    (entry.grade === 2 || entry.grade === 3) &&
    (entry.subject === 'math' || entry.subject === 'reading') &&
    typeof entry.score === 'number' &&
    typeof entry.band === 'string' &&
    typeof entry.correct === 'number' &&
    typeof entry.total === 'number' &&
    (entry.mode === undefined || entry.mode === 'map') &&
    (entry.rit === undefined || typeof entry.rit === 'number')
  )
}

export function parseHistory(raw: string | null): HistoryEntry[] {
  if (!raw) return []
  try {
    const data: unknown = JSON.parse(raw)
    return Array.isArray(data) ? data.filter(isEntry).slice(0, MAX_ENTRIES) : []
  } catch {
    return []
  }
}

const newestFirst = (a: HistoryEntry, b: HistoryEntry) => b.date.localeCompare(a.date)

let dbPromise: Promise<IDBDatabase> | undefined

function openDb(): Promise<IDBDatabase> {
  dbPromise ??= new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(HISTORY)) db.createObjectStore(HISTORY, { keyPath: 'id' })
      if (!db.objectStoreNames.contains(RESULTS)) db.createObjectStore(RESULTS)
    }
    request.onsuccess = () => {
      // Let a newer version of the app in another tab upgrade the database.
      request.result.onversionchange = () => request.result.close()
      resolve(request.result)
    }
    request.onerror = () => reject(request.error)
  })
    .then(async (db) => {
      await importLegacyHistory(db)
      return db
    })
    .catch((error: unknown) => {
      dbPromise = undefined
      throw error
    })
  return dbPromise
}

/** Moves summaries saved by older versions (or restored by hand) from localStorage into IndexedDB. */
async function importLegacyHistory(db: IDBDatabase): Promise<void> {
  try {
    const raw = localStorage.getItem(LEGACY_KEY)
    if (raw === null) return
    const tx = db.transaction(HISTORY, 'readwrite')
    for (const entry of parseHistory(raw)) tx.objectStore(HISTORY).put(entry)
    await completion(tx)
    localStorage.removeItem(LEGACY_KEY)
  } catch {
    // Leave the old copy in place and try again next time.
  }
}

function completion(tx: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
    tx.onabort = () => reject(tx.error)
  })
}

function request<T>(req: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

/** Deletes every record in `store` whose key is not in `keep`. */
function prune(store: IDBObjectStore, keep: Set<string>): void {
  const keys = store.getAllKeys()
  keys.onsuccess = () => {
    for (const key of keys.result) if (!keep.has(String(key))) store.delete(key)
  }
}

/** Newest first, at most MAX_ENTRIES. */
export async function loadHistory(): Promise<HistoryEntry[]> {
  try {
    const db = await openDb()
    const entries = await request<unknown[]>(db.transaction(HISTORY).objectStore(HISTORY).getAll())
    return entries.filter(isEntry).sort(newestFirst).slice(0, MAX_ENTRIES)
  } catch {
    return []
  }
}

/** Saves a finished test's summary and full result, keeping only the newest MAX_ENTRIES tests. */
export async function saveResult(result: BenchmarkResult): Promise<HistoryEntry> {
  const entry: HistoryEntry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    date: new Date().toISOString(),
    grade: result.grade,
    subject: result.subject,
    score: result.score,
    band: result.band,
    correct: result.correct,
    total: result.total,
    ...(result.map && { mode: 'map' as const, rit: result.map.rit }),
  }
  try {
    const db = await openDb()
    const tx = db.transaction([HISTORY, RESULTS], 'readwrite')
    const history = tx.objectStore(HISTORY)
    const results = tx.objectStore(RESULTS)
    history.put(entry)
    results.put(result, entry.id)
    const all = history.getAll()
    all.onsuccess = () => {
      const keep = new Set((all.result as unknown[]).filter(isEntry).sort(newestFirst).slice(0, MAX_ENTRIES).map((e) => e.id))
      prune(history, keep)
      prune(results, keep)
    }
    await completion(tx)
  } catch {
    // Storage can be full or disabled (private mode); the result still shows, it just isn't kept.
  }
  return entry
}

export async function loadResult(id: string): Promise<BenchmarkResult | undefined> {
  try {
    const db = await openDb()
    return await request<BenchmarkResult | undefined>(db.transaction(RESULTS).objectStore(RESULTS).get(id))
  } catch {
    return undefined
  }
}

/** Ids of history entries whose full results are saved and can be reopened. */
export async function storedResultIds(): Promise<Set<string>> {
  try {
    const db = await openDb()
    const keys = await request(db.transaction(RESULTS).objectStore(RESULTS).getAllKeys())
    return new Set(keys.map(String))
  } catch {
    return new Set()
  }
}

export async function clearHistory(): Promise<void> {
  try {
    const db = await openDb()
    const tx = db.transaction([HISTORY, RESULTS], 'readwrite')
    tx.objectStore(HISTORY).clear()
    tx.objectStore(RESULTS).clear()
    await completion(tx)
  } catch {
    // Ignore unavailable storage.
  }
}
