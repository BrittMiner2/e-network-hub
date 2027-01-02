// Local accounts/profiles for The E Network hub (1.1.2 placeholder-to-real).
// Multiple named profiles live on this device only; no server account, no
// password, no cloud sync, and the UI says so plainly. The active profile's
// progress is the flat save the app already reads and writes; the registry
// carries a snapshot per profile, refreshed for the active profile whenever
// the save is serialized, so switching never loses the outgoing profile.
// Pure functions only, unit-tested in scripts/check-progression.cjs.

export type LocalProfile = {
  id: string;
  name: string;
  createdAt: string;
  save: Record<string, unknown>;
};

export type ProfileRegistry = {
  activeId: string;
  profiles: LocalProfile[];
};

export const MAX_PROFILES = 5;
export const MAX_PROFILE_NAME = 24;
// One fresh-start figure for the initial wallet, resetFields, a new
// profile and every spoken or visible line that names it (Lane 4x).
export const FRESH_START_POINTS = 600;

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === 'object' && !Array.isArray(v);
}

// A profile snapshot never nests the registry inside itself.
export function stripRegistry(save: Record<string, unknown>): Record<string, unknown> {
  const { profileRegistry: _ignored, ...rest } = save;
  return rest;
}

export function cleanProfileName(name: string): string {
  return name.trim().replace(/\s+/g, ' ').slice(0, MAX_PROFILE_NAME);
}

function freshId(existing: LocalProfile[], now: string): string {
  const base = `p-${Date.parse(now) || 0}`;
  let id = base;
  let n = 1;
  while (existing.some((p) => p.id === id)) {
    n += 1;
    id = `${base}-${n}`;
  }
  return id;
}

// Build a sane registry from whatever was persisted. A legacy flat save with
// no registry becomes a single profile holding that save, so existing
// players keep their progress under "Player 1" and can rename it.
export function normalizeRegistry(raw: unknown, flatSave: Record<string, unknown>, now: string = new Date().toISOString()): ProfileRegistry {
  if (isPlainObject(raw) && Array.isArray(raw.profiles)) {
    const seen = new Set<string>();
    const profiles: LocalProfile[] = [];
    for (const entry of raw.profiles) {
      if (!isPlainObject(entry)) continue;
      const id = typeof entry.id === 'string' && entry.id ? entry.id : '';
      const name = typeof entry.name === 'string' ? cleanProfileName(entry.name) : '';
      if (!id || !name || seen.has(id)) continue;
      seen.add(id);
      profiles.push({
        id,
        name,
        createdAt: typeof entry.createdAt === 'string' ? entry.createdAt : now,
        save: isPlainObject(entry.save) ? stripRegistry(entry.save) : {},
      });
      if (profiles.length >= MAX_PROFILES) break;
    }
    if (profiles.length) {
      const activeId = typeof raw.activeId === 'string' && profiles.some((p) => p.id === raw.activeId)
        ? raw.activeId
        : profiles[0].id;
      return { activeId, profiles };
    }
  }
  const first: LocalProfile = { id: freshId([], now), name: 'Player 1', createdAt: now, save: stripRegistry(flatSave) };
  return { activeId: first.id, profiles: [first] };
}

// Registry as persisted/exported: the active profile's snapshot is replaced
// with the current flat save, so the stored registry is never stale.
export function serializeRegistry(registry: ProfileRegistry, flatSave: Record<string, unknown>): ProfileRegistry {
  return {
    activeId: registry.activeId,
    profiles: registry.profiles.map((p) => (p.id === registry.activeId ? { ...p, save: stripRegistry(flatSave) } : p)),
  };
}

export function activeProfile(registry: ProfileRegistry): LocalProfile {
  return registry.profiles.find((p) => p.id === registry.activeId) ?? registry.profiles[0];
}

type Result = { ok: true; registry: ProfileRegistry; save: Record<string, unknown> } | { ok: false; error: string };

// Create a fresh profile and switch to it. The outgoing profile's current
// flat save is snapshotted first; the new profile starts from defaults
// (empty save), never from a copy of someone else's progress.
export function createProfile(registry: ProfileRegistry, flatSave: Record<string, unknown>, name: string, now: string = new Date().toISOString()): Result {
  const clean = cleanProfileName(name);
  if (!clean) return { ok: false, error: 'Name the new local profile first.' };
  if (registry.profiles.length >= MAX_PROFILES) {
    return { ok: false, error: `This device holds up to ${MAX_PROFILES} local profiles; delete one before adding another.` };
  }
  if (registry.profiles.some((p) => p.name.toLowerCase() === clean.toLowerCase())) {
    return { ok: false, error: `A local profile named ${clean} already exists on this device.` };
  }
  const snapshot = serializeRegistry(registry, flatSave);
  const profile: LocalProfile = { id: freshId(snapshot.profiles, now), name: clean, createdAt: now, save: {} };
  return { ok: true, registry: { activeId: profile.id, profiles: [...snapshot.profiles, profile] }, save: {} };
}

// Switch profiles: snapshot the outgoing flat save, hand back the incoming
// profile's stored save for the app to apply over fresh defaults.
export function switchProfile(registry: ProfileRegistry, flatSave: Record<string, unknown>, targetId: string): Result {
  const target = registry.profiles.find((p) => p.id === targetId);
  if (!target) return { ok: false, error: 'That local profile no longer exists on this device.' };
  if (targetId === registry.activeId) return { ok: false, error: `${target.name} is already the active profile.` };
  const snapshot = serializeRegistry(registry, flatSave);
  return { ok: true, registry: { activeId: targetId, profiles: snapshot.profiles }, save: target.save };
}

export function renameProfile(registry: ProfileRegistry, targetId: string, name: string): { ok: true; registry: ProfileRegistry } | { ok: false; error: string } {
  const clean = cleanProfileName(name);
  if (!clean) return { ok: false, error: 'Name cannot be empty.' };
  if (!registry.profiles.some((p) => p.id === targetId)) return { ok: false, error: 'That local profile no longer exists on this device.' };
  if (registry.profiles.some((p) => p.id !== targetId && p.name.toLowerCase() === clean.toLowerCase())) {
    return { ok: false, error: `A local profile named ${clean} already exists on this device.` };
  }
  return { ok: true, registry: { ...registry, profiles: registry.profiles.map((p) => (p.id === targetId ? { ...p, name: clean } : p)) } };
}

// Deleting is for inactive profiles only; the active profile and the last
// remaining profile cannot be deleted, so progress is never orphaned.
export function deleteProfile(registry: ProfileRegistry, targetId: string): { ok: true; registry: ProfileRegistry } | { ok: false; error: string } {
  if (registry.profiles.length <= 1) return { ok: false, error: 'The only local profile on this device cannot be deleted.' };
  if (targetId === registry.activeId) return { ok: false, error: 'Switch to another profile before deleting the active one.' };
  if (!registry.profiles.some((p) => p.id === targetId)) return { ok: false, error: 'That local profile no longer exists on this device.' };
  return { ok: true, registry: { ...registry, profiles: registry.profiles.filter((p) => p.id !== targetId) } };
}

// --- Lane 4x readiness reads: Tools profile + shared-wallet reset ---
// Pure mirrors of the handlers above and the screen confirm gate, so a
// spoken label names subject and exact standing before the tap, and a
// tap that cannot act never speaks the verb (readinessAccessibilityLabel
// in games/progression.ts renders the one spoken shape). Destructive
// reads take the confirm setting and armed state the screen holds, so
// arm-first, armed and confirmation-off each speak exactly what the
// next tap does; the handler still re-reads the setting at tap time.
export interface ProfileReadiness { state: 'ready' | 'claimed' | 'incomplete'; subject: string; detail: string; }
export interface DestructiveConfirm { confirmRequired: boolean; armed: boolean; }

function confirmDetail(confirm: DestructiveConfirm, act: string): string {
  if (confirm.armed) return `confirmation armed; this tap ${act}`;
  if (confirm.confirmRequired) return `destructive confirmation is on; first tap only arms confirmation and changes nothing, second tap ${act}`;
  return `destructive confirmation is off; this tap ${act} immediately, with no second tap`;
}

function savedPoints(profile: LocalProfile): number {
  return typeof profile.save.points === 'number' ? profile.save.points : FRESH_START_POINTS;
}

export function switchProfileReadiness(registry: ProfileRegistry, targetId: string): ProfileReadiness {
  const target = registry.profiles.find((p) => p.id === targetId);
  if (!target) return { state: 'incomplete', subject: 'that local profile', detail: 'it no longer exists on this device' };
  if (targetId === registry.activeId) return { state: 'claimed', subject: `local profile ${target.name}`, detail: 'progress already loaded from this device' };
  return { state: 'ready', subject: `local profile ${target.name}`, detail: `${savedPoints(target).toLocaleString()} E Points saved; ${activeProfile(registry).name} is snapshotted first, so switching back restores it; local only, no server account or cloud sync` };
}

export function deleteProfileReadiness(registry: ProfileRegistry, targetId: string, confirm: DestructiveConfirm): ProfileReadiness {
  const target = registry.profiles.find((p) => p.id === targetId);
  const subject = target ? `local profile ${target.name}` : 'that local profile';
  // Lane 3an purge exact: the rotating backup is purged forward to the
  // post-delete save and any named pre-import recovery copy is deleted
  // with the profile, so neither on-device copy can resurrect it; an
  // exported code already shared lives outside this device and is not
  // recalled by deleting here.
  const purge = 'the on-device backup is purged to the post-delete save and any pre-import recovery copy on this device is deleted with it, so neither copy can bring it back; a corrupt-save quarantine copy, if standing, is preserved untouched and is not restorable from the save card, with its retention left to Aerick; an exported save code already shared is outside this device and is not recalled';
  // Screen gate first, handler gates after, same order as the tap:
  // an unarmed confirm-required tap arms even before validation.
  if (confirm.confirmRequired && !confirm.armed) {
    return { state: 'ready', subject, detail: `${confirmDetail(confirm, `deletes ${target ? target.name : 'it'} and its saved progress from this device, which cannot be undone`)}; ${purge}` };
  }
  if (registry.profiles.length <= 1) return { state: 'incomplete', subject, detail: 'the only local profile on this device cannot be deleted' };
  if (targetId === registry.activeId) return { state: 'incomplete', subject, detail: 'switch to another profile before deleting the active one' };
  if (!target) return { state: 'incomplete', subject, detail: 'it no longer exists on this device' };
  return { state: 'ready', subject, detail: `${savedPoints(target).toLocaleString()} E Points saved with it; ${confirmDetail(confirm, `deletes ${target.name} and its saved progress from this device, which cannot be undone`)}; ${purge}; ${activeProfile(registry).name} stays active and untouched` };
}

export function createProfileReadiness(registry: ProfileRegistry, name: string): ProfileReadiness {
  const clean = cleanProfileName(name);
  if (!clean) return { state: 'incomplete', subject: 'a new local profile', detail: `type a name first, up to ${MAX_PROFILE_NAME} characters; ${registry.profiles.length} of ${MAX_PROFILES} profile slots used` };
  if (registry.profiles.length >= MAX_PROFILES) return { state: 'incomplete', subject: `local profile ${clean}`, detail: `this device holds up to ${MAX_PROFILES} local profiles and all ${MAX_PROFILES} slots are used; delete one before adding another` };
  if (registry.profiles.some((p) => p.name.toLowerCase() === clean.toLowerCase())) return { state: 'incomplete', subject: `local profile ${clean}`, detail: 'a local profile with that name already exists on this device' };
  return { state: 'ready', subject: `local profile ${clean} and switch to it`, detail: `starts fresh at ${FRESH_START_POINTS} E Points, never a copy of another profile; ${activeProfile(registry).name} is saved first and can be switched back to; ${registry.profiles.length} of ${MAX_PROFILES} slots used before this tap; local only, no server account, password or cloud sync` };
}

export function renameProfileReadiness(registry: ProfileRegistry, name: string): ProfileReadiness {
  const clean = cleanProfileName(name);
  const active = activeProfile(registry);
  if (!clean) return { state: 'incomplete', subject: `active local profile ${active.name}`, detail: `type the new name first, up to ${MAX_PROFILE_NAME} characters` };
  if (!registry.profiles.some((p) => p.id === registry.activeId)) return { state: 'incomplete', subject: `active local profile ${active.name}`, detail: 'it no longer exists on this device' };
  if (registry.profiles.some((p) => p.id !== registry.activeId && p.name.toLowerCase() === clean.toLowerCase())) return { state: 'incomplete', subject: `active local profile ${active.name}`, detail: `a local profile named ${clean} already exists on this device` };
  const capped = name.trim().replace(/\s+/g, ' ').length > MAX_PROFILE_NAME ? `; the name is capped at ${MAX_PROFILE_NAME} characters, so it lands exactly as spoken` : '';
  const same = clean === active.name ? '; that is already its name, so nothing changes' : '';
  return { state: 'ready', subject: `active local profile ${active.name} to ${clean}`, detail: `progress, points and collection stay exactly as they are${capped}${same}` };
}

export function resetProfileReadiness(registry: ProfileRegistry, points: number, confirm: DestructiveConfirm): ProfileReadiness {
  const active = activeProfile(registry);
  const others = registry.profiles.length - 1;
  return { state: 'ready', subject: `active local profile ${active.name} save`, detail: `${points.toLocaleString()} E Points and all progress on this profile are replaced with a fresh ${FRESH_START_POINTS} E Points start; export a save code first if you want a backup; ${others === 0 ? 'no other local profiles on this device' : `${others} other local profile${others === 1 ? '' : 's'} on this device untouched`}; ${confirmDetail(confirm, `resets ${active.name}, which cannot be undone`)}; the on-device backup is purged to the fresh save, so the old progress cannot resurrect from it, while a pre-import recovery copy or exported code you kept still holds the old save until you replace or delete it, and a corrupt-save quarantine copy, if standing, is preserved untouched through the reset` };
}
