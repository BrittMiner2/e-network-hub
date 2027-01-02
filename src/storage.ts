// Local save storage for The E Network hub.
// Primary route: expo-file-system (SDK 58 File and Paths API) writing one JSON
// file into the app document directory, so progress survives app restarts on
// device. Fallback: an in-memory map, used only if the native module is
// unavailable (for example a JS-only preview), so the app never crashes and
// the honest status line can say which route is active. No account, no cloud,
// no network; the save never leaves the device.
import { File, Paths } from 'expo-file-system';
import { encodeRecoveryEnvelope, decodeRecoveryEnvelope, RecoveryMetadata } from './saveTransfer';

export type SaveData = Record<string, unknown>;

const SAVE_NAME = 'e-network-save.json';
const SAVE_BACKUP_NAME = 'e-network-save.backup.json';
// Lane 3an named recovery: the save standing before a confirmed import,
// kept beside the save and never rotated by ordinary autosaves, so the
// pre-import progress stays restorable from the save card until the next
// import replaces it, a profile delete purges it, or it is swapped back.
const SAVE_RECOVERY_NAME = 'e-network-save.pre-import.json';
// Lane 3ao corrupt-save quarantine: one bounded slot per source (the
// main save and its rotating backup), each holding a one-line JSON
// meta header plus at most QUARANTINE_CAP_CHARS of the corrupt text.
// A newer corruption of the same source replaces only that source's
// slot; autosaves, imports, restores, resets and profile deletes
// preserve both slots, and age alone never deletes one. Retention
// beyond that bound is Aerick's decision (see
// docs/quarantine-retention-policy-2027-01-01.md); the only removals
// in code are that same-source replacement, an explicit clearSave,
// and uninstalling the app. The raw corrupt text is never echoed in
// any read: summaries speak source, date and character counts only.
const SAVE_QUARANTINE_MAIN_NAME = 'e-network-save.corrupt-main.txt';
const SAVE_QUARANTINE_BACKUP_NAME = 'e-network-save.corrupt-backup.txt';
export const QUARANTINE_CAP_CHARS = 1048576;
export type QuarantineSource = 'main' | 'backup';
export type QuarantineSlot = {
  source: QuarantineSource;
  quarantinedAt: string;
  originalChars: number;
  storedChars: number;
  truncated: boolean;
};
export type QuarantineSummary = { slots: QuarantineSlot[]; capChars: number };
let memoryFallback: string | null = null;
let memoryRecovery: string | null = null;
const memoryQuarantine: Record<QuarantineSource, string | null> = { main: null, backup: null };
let fileRouteWorks: boolean | null = null;

function saveFile(): File {
  return new File(Paths.document, SAVE_NAME);
}

export function storageRoute(): 'device file' | 'in-memory fallback' {
  if (fileRouteWorks === null) {
    try {
      const f = saveFile();
      void f.exists;
      fileRouteWorks = true;
    } catch {
      fileRouteWorks = false;
    }
  }
  return fileRouteWorks ? 'device file' : 'in-memory fallback';
}

function parseSaveObject(raw: string): SaveData | null {
  try {
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? (parsed as SaveData) : null;
  } catch {
    return null;
  }
}

function quarantineFileName(source: QuarantineSource): string {
  return source === 'main' ? SAVE_QUARANTINE_MAIN_NAME : SAVE_QUARANTINE_BACKUP_NAME;
}

// Preserve corrupt text in its bounded slot before anything heals or
// overwrites the source file. Returns true only when the device-file
// slot holds it; false means the slot write failed (memory holds a
// session copy) and the caller must not overwrite the source, or the
// corrupt copy would be lost with nothing preserved on device.
function quarantineCorrupt(source: QuarantineSource, raw: string): boolean {
  const stored = raw.slice(0, QUARANTINE_CAP_CHARS);
  const meta: QuarantineSlot = {
    source,
    quarantinedAt: new Date().toISOString(),
    originalChars: raw.length,
    storedChars: stored.length,
    truncated: stored.length < raw.length,
  };
  const body = `${JSON.stringify(meta)}\n${stored}`;
  try {
    const f = new File(Paths.document, quarantineFileName(source));
    if (!f.exists) f.create({ intermediates: true });
    f.writeSync(body);
    memoryQuarantine[source] = body;
    fileRouteWorks = true;
    return true;
  } catch {
    memoryQuarantine[source] = body;
    return false;
  }
}

function readQuarantineSlot(source: QuarantineSource): QuarantineSlot | null {
  let body: string | null = null;
  try {
    const f = new File(Paths.document, quarantineFileName(source));
    if (f.exists) {
      body = f.textSync();
      fileRouteWorks = true;
    }
  } catch { /* unreadable slot falls through to the memory copy */ }
  if (body === null) body = memoryQuarantine[source];
  if (!body) return null;
  const nl = body.indexOf('\n');
  if (nl < 0) return null;
  try {
    const meta = JSON.parse(body.slice(0, nl)) as Partial<QuarantineSlot>;
    if (meta.source !== source || typeof meta.quarantinedAt !== 'string'
      || typeof meta.originalChars !== 'number' || typeof meta.storedChars !== 'number') return null;
    return {
      source,
      quarantinedAt: meta.quarantinedAt,
      originalChars: meta.originalChars,
      storedChars: meta.storedChars,
      truncated: meta.truncated === true,
    };
  } catch {
    return null;
  }
}

// Exact quarantine read for the save card: which slots stand, when
// each was quarantined, and how much corrupt text each holds against
// the bound. Meta only; the corrupt text itself is never returned.
export function loadQuarantineSummary(): QuarantineSummary | null {
  const slots = ([readQuarantineSlot('main'), readQuarantineSlot('backup')] as (QuarantineSlot | null)[])
    .filter((slot): slot is QuarantineSlot => slot !== null);
  return slots.length ? { slots, capChars: QUARANTINE_CAP_CHARS } : null;
}

export function clearQuarantine(): void {
  memoryQuarantine.main = null;
  memoryQuarantine.backup = null;
  for (const source of ['main', 'backup'] as QuarantineSource[]) {
    try {
      const f = new File(Paths.document, quarantineFileName(source));
      if (f.exists) f.delete();
    } catch {
      fileRouteWorks = false;
    }
  }
}

export function loadSave(): SaveData | null {
  try {
    const f = saveFile();
    let mainCorruptHeld = true;
    if (f.exists) {
      const raw = f.textSync();
      fileRouteWorks = true;
      const parsed = parseSaveObject(raw);
      if (parsed) return parsed;
      // Lane 3ao: corrupt main is quarantined before the backup heals
      // over it, so recovery never destroys the only corrupt copy.
      mainCorruptHeld = quarantineCorrupt('main', raw);
    }
    // Main missing or corrupt: the rotating backup is the recovery
    // copy. A missing main with a valid backup restores it, exactly
    // like a corrupt main does.
    const bak = new File(Paths.document, SAVE_BACKUP_NAME);
    if (bak.exists) {
      const rawBak = bak.textSync();
      fileRouteWorks = true;
      const parsedBak = parseSaveObject(rawBak);
      if (parsedBak) {
        // Heal the main file from the backup now, unless the corrupt
        // main could not be quarantined: then it stays untouched on
        // disk and this session runs on the backup in memory, so no
        // corrupt copy is overwritten unpreserved. Healing matters
        // because the next writeSave would otherwise rotate the
        // corrupt main over this good backup (writeSave also guards
        // that rotation itself now).
        if (mainCorruptHeld) {
          try {
            const main = saveFile();
            if (!main.exists) main.create({ intermediates: true });
            main.writeSync(rawBak);
          } catch { /* healed copy is best-effort; parsed save still returns */ }
        }
        return parsedBak;
      }
      quarantineCorrupt('backup', rawBak);
    }
    if (!memoryFallback) return null;
    return parseSaveObject(memoryFallback);
  } catch {
    fileRouteWorks = false;
    if (!memoryFallback) return null;
    return parseSaveObject(memoryFallback);
  }
}

export type WriteSaveOptions = {
  // Lane 3an delete/reset purge: the rotating backup is overwritten with
  // the NEW save instead of the previous one, so a deleted profile (or a
  // reset profile's old progress) cannot resurrect from the backup if the
  // main file later corrupts. Retention stays one backup copy; only its
  // contents are purged forward.
  purgeBackup?: boolean;
};

export function writeSave(data: SaveData, options?: WriteSaveOptions): boolean {
  const raw = JSON.stringify(data);
  try {
    const f = saveFile();
    if (options?.purgeBackup) {
      // Main first, then purge the backup forward to the same new save:
      // a crash between the two still loads the new main, never the old.
      if (!f.exists) f.create({ intermediates: true });
      f.writeSync(raw);
      try {
        const bak = new File(Paths.document, SAVE_BACKUP_NAME);
        if (!bak.exists) bak.create({ intermediates: true });
        bak.writeSync(raw);
      } catch {
        // A backup that cannot be purged forward is deleted instead, so
        // the pre-delete copy is never retained by a failed write.
        try {
          const bak = new File(Paths.document, SAVE_BACKUP_NAME);
          if (bak.exists) bak.delete();
        } catch { /* main already holds the purged save */ }
      }
      fileRouteWorks = true;
      return true;
    }
    if (f.exists) {
      // Rotate the previous save to backup before overwriting, but
      // only when it still parses as a save: rotating a corrupt main
      // would destroy the good backup. A corrupt main is quarantined
      // instead (Lane 3ao) and the backup stands untouched. This is
      // also what makes the next import preserve the quarantined
      // copy: confirm-import writes through here and neither slot
      // is rotated, replaced or deleted by the import.
      const previous = f.textSync();
      if (parseSaveObject(previous)) {
        try {
          const bak = new File(Paths.document, SAVE_BACKUP_NAME);
          if (!bak.exists) bak.create({ intermediates: true });
          bak.writeSync(previous);
        } catch { /* backup is best-effort; the write below still proceeds */ }
      } else {
        quarantineCorrupt('main', previous);
      }
    } else f.create({ intermediates: true });
    f.writeSync(raw);
    fileRouteWorks = true;
    return true;
  } catch {
    fileRouteWorks = false;
    memoryFallback = raw;
    return false;
  }
}

// --- Lane 3an pre-import recovery copy, Lane 3ap metadata envelope ---
// Written once at confirm-import (and swapped at restore), read only by
// the explicit restore door: loadSave never falls back to it silently,
// so a replaced save cannot resurrect without the player's tap. Returns
// true only when the device file holds it; the in-memory copy keeps it
// restorable for this session when the file route is unavailable, and
// the caller names that standing exactly.
export function writePreImportRecovery(data: SaveData, preservedAt: string = new Date().toISOString()): boolean {
  // Lane 3ap: the copy stands in the exact metadata envelope
  // (timestamp, profile names, counts, checksum); the raw save is
  // the payload inside it and is never shown on the save card.
  const raw = encodeRecoveryEnvelope(data, preservedAt);
  try {
    const f = new File(Paths.document, SAVE_RECOVERY_NAME);
    if (!f.exists) f.create({ intermediates: true });
    f.writeSync(raw);
    memoryRecovery = raw;
    fileRouteWorks = true;
    return true;
  } catch {
    fileRouteWorks = false;
    memoryRecovery = raw;
    return false;
  }
}

function readRecoveryText(): string | null {
  try {
    const f = new File(Paths.document, SAVE_RECOVERY_NAME);
    if (f.exists) {
      const raw = f.textSync();
      fileRouteWorks = true;
      return raw;
    }
  } catch { /* unreadable recovery falls through to the memory copy */ }
  return memoryRecovery;
}

export function loadPreImportRecovery(): SaveData | null {
  const raw = readRecoveryText();
  if (!raw) return null;
  // Envelope copies verify checksum and metadata exact; legacy raw
  // copies (Lane 3an format) still read. A copy that fails either
  // check reads as none and is left untouched on disk.
  const decoded = decodeRecoveryEnvelope(raw);
  return decoded.ok ? decoded.payload : null;
}

// Exact metadata read for the save card: timestamp, profile names,
// counts and checksum standing, without returning the payload.
export function loadPreImportRecoveryMetadata(): RecoveryMetadata | null {
  const raw = readRecoveryText();
  if (!raw) return null;
  const decoded = decodeRecoveryEnvelope(raw);
  return decoded.ok ? decoded.metadata : null;
}

export function clearPreImportRecovery(): void {
  memoryRecovery = null;
  try {
    const f = new File(Paths.document, SAVE_RECOVERY_NAME);
    if (f.exists) f.delete();
  } catch {
    fileRouteWorks = false;
  }
}

// Named JSON documents beside the save (for example the commerce cart and
// order history, which belong to the device rather than one game profile).
// Same route and fallback honesty as the save itself.
const memoryDocs: Record<string, string> = {};

export function loadNamedJson(name: string): unknown {
  try {
    const f = new File(Paths.document, name);
    if (!f.exists) return null;
    fileRouteWorks = true;
    try {
      return JSON.parse(f.textSync()) as unknown;
    } catch {
      // Corrupt document, working route: report no document, but do not
      // mislabel the device-file route as an in-memory fallback.
      return memoryDocs[name] ? (JSON.parse(memoryDocs[name]) as unknown) : null;
    }
  } catch {
    fileRouteWorks = false;
    try {
      return memoryDocs[name] ? (JSON.parse(memoryDocs[name]) as unknown) : null;
    } catch {
      return null;
    }
  }
}

export function writeNamedJson(name: string, data: unknown): boolean {
  const raw = JSON.stringify(data);
  try {
    const f = new File(Paths.document, name);
    if (!f.exists) f.create({ intermediates: true });
    f.writeSync(raw);
    fileRouteWorks = true;
    return true;
  } catch {
    fileRouteWorks = false;
    memoryDocs[name] = raw;
    return false;
  }
}

export function clearSave(): void {
  memoryFallback = null;
  try {
    const f = saveFile();
    if (f.exists) f.delete();
    // The backup must go too, or loadSave resurrects the cleared save.
    const bak = new File(Paths.document, SAVE_BACKUP_NAME);
    if (bak.exists) bak.delete();
    // Lane 3an: the named pre-import recovery copy goes with them, or a
    // cleared save stays restorable from the save card.
    clearPreImportRecovery();
    // Lane 3ao: an explicit full clear is one of only three removals
    // of the corrupt-save quarantine (same-source replacement and
    // uninstall are the others); age and imports never delete it.
    clearQuarantine();
  } catch {
    fileRouteWorks = false;
  }
}
