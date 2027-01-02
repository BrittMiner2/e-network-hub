// Claimables Radar, hub side (Aerick Dec 30, 2026; no placeholders).
// Mirrors E Rainbow claimablesDiscovery: read-only discovery over a registry
// of official checkers and onchain probes. Eligibility that was not read
// onchain or on an official checker is reported unknown, never zero, and no
// amount is invented. This module never claims, signs, or connects a wallet;
// each user checks and signs their own actions in E Rainbow or the official
// checker after verifying the domain.

export type ClaimChecker = {
  id: string;
  name: string;
  chainId: number;
  url: string;
  kind: 'official-checker' | 'onchain-probe';
  contract?: string;
  probeSignature?: string; // "0x<8 hex selector>:claimable(address)"
  note: string;
  verifiedAtIso: string;
};

// Registry entries are added only with a verified official route and date.
// The E Network airdrop board entry matches E Rainbow's registry exactly.
export const CLAIM_CHECKERS: ClaimChecker[] = [
  {
    id: 'e-network-airdrop-board',
    name: 'E Network airdrop board (Writ Fi / Elyon / QMS)',
    chainId: 91342,
    url: 'https://github.com/BrittMiner2/e-rainbow',
    kind: 'official-checker',
    note: 'Burner-only board tracked in E Rainbow; eligibility is per-project and unconfirmed until each checker opens.',
    verifiedAtIso: '2026-12-30T18:48:00.000Z',
  },
];

export type ClaimableStatus = 'unknown' | 'claimable' | 'none' | 'error';

export type ClaimableResult = {
  checkerId: string;
  status: ClaimableStatus;
  amountRaw?: string; // only when read onchain
  detail: string;
  nextAction: string;
};

// Lane 4z: address-shape constants single-source; validator, probe
// encoder and spoken labels read these figures.
export const RADAR_ADDRESS_HEX_CHARS = 40;
export const RADAR_SEED_SHAPED_MIN_WORDS = 6;
export const RADAR_PRIVATE_KEY_HEX_CHARS = 64;
const ADDRESS = new RegExp(`^0x[0-9a-fA-F]{${RADAR_ADDRESS_HEX_CHARS}}$`);

export function validateRadarAddress(address: string): { ok: true; address: string } | { ok: false; error: string } {
  const trimmed = (address || '').trim();
  if (!ADDRESS.test(trimmed)) {
    return { ok: false, error: 'Enter a public 0x wallet address only. Never enter a seed phrase or private key; the radar is read-only and needs neither.' };
  }
  return { ok: true, address: trimmed.toLowerCase() };
}

/** eth_call payload for a claimable(address)-style probe. Pure, testable. */
export function encodeAddressProbe(signature: string, address: string): { data: string } {
  const [selector] = signature.split(':');
  if (!/^0x[0-9a-fA-F]{8}$/.test(selector)) throw new Error(`Invalid probe selector: ${signature}`);
  const clean = address.toLowerCase().replace(/^0x/, '');
  if (!new RegExp(`^[0-9a-f]{${RADAR_ADDRESS_HEX_CHARS}}$`).test(clean)) throw new Error(`Invalid address: ${address}`);
  return { data: `${selector}${clean.padStart(64, '0')}` };
}

function nextActionFor(checker: ClaimChecker, status: ClaimableStatus): string {
  if (status === 'claimable') return 'Review in E Rainbow and sign your own claim only after verifying the contract and domain; the radar never claims for you.';
  if (status === 'none') return 'Onchain probe read zero for this address; no action. A zero here says nothing about other checkers.';
  if (status === 'error') return 'Probe failed; retry later or check the official checker. Eligibility stays unknown, not zero.';
  return `Eligibility unknown until checked on the official checker (${checker.url}); verify the domain before connecting any wallet, empty burner only for airdrop quests.`;
}

/**
 * Local radar scan. Onchain-probe entries are probed only when the caller
 * supplies an RPC URL for that chain and a fetch implementation; official
 * checkers and unconfigured chains return honest unknown. No network call is
 * made by default, so the hub card works offline and invents nothing.
 */
export async function scanClaimables(
  address: string,
  rpcByChainId: Record<number, string> = {},
  fetchFn?: typeof fetch,
  checkers: ClaimChecker[] = CLAIM_CHECKERS,
): Promise<{ ok: true; results: ClaimableResult[] } | { ok: false; error: string }> {
  const validated = validateRadarAddress(address);
  if (!validated.ok) return validated;
  const results = await Promise.all(
    checkers.map(async (checker): Promise<ClaimableResult> => {
      const unknown = (detail: string): ClaimableResult => ({ checkerId: checker.id, status: 'unknown', detail, nextAction: nextActionFor(checker, 'unknown') });
      if (checker.kind !== 'onchain-probe' || !checker.contract || !checker.probeSignature) {
        return unknown('Official checker entry; eligibility unknown until checked there, no amount claimed or implied.');
      }
      const rpcUrl = rpcByChainId[checker.chainId];
      if (!rpcUrl || !fetchFn) return unknown('No public RPC configured for this chain in this build; eligibility unknown, not zero.');
      try {
        const { data } = encodeAddressProbe(checker.probeSignature, validated.address);
        const res = await fetchFn(rpcUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'eth_call', params: [{ to: checker.contract, data }, 'latest'] }),
        });
        if (!res.ok) return { checkerId: checker.id, status: 'error', detail: `RPC error ${res.status}`, nextAction: nextActionFor(checker, 'error') };
        const json = (await res.json()) as { result?: string; error?: { message?: string } };
        if (!json.result) return { checkerId: checker.id, status: 'error', detail: json.error?.message ?? 'Empty RPC result', nextAction: nextActionFor(checker, 'error') };
        const amount = BigInt(json.result);
        return amount > 0n
          ? { checkerId: checker.id, status: 'claimable', amountRaw: amount.toString(), detail: 'Read onchain via eth_call.', nextAction: nextActionFor(checker, 'claimable') }
          : { checkerId: checker.id, status: 'none', amountRaw: '0', detail: 'Onchain probe returned zero.', nextAction: nextActionFor(checker, 'none') };
      } catch (e) {
        return { checkerId: checker.id, status: 'error', detail: e instanceof Error ? e.message : 'Probe failed', nextAction: nextActionFor(checker, 'error') };
      }
    }),
  );
  return { ok: true, results };
}

export function radarSummary(results: ClaimableResult[]) {
  const count = (s: ClaimableStatus) => results.filter((r) => r.status === s).length;
  return {
    total: results.length,
    claimable: count('claimable'),
    none: count('none'),
    unknown: count('unknown'),
    error: count('error'),
    // Honest headline: unknown is never folded into none.
    headline:
      count('claimable') > 0
        ? `${count('claimable')} claimable read onchain; ${count('unknown')} still unknown until checked officially.`
        : count('unknown') > 0
          ? `Nothing confirmed claimable; ${count('unknown')} unknown until checked on official checkers. Unknown is not zero.`
          : 'All probed checkers read zero onchain for this address.',
    disclosure: 'Read-only radar. It never claims, signs, or connects a wallet. Verify every domain and contract; each user signs their own actions.',
  } as const;
}

// Lane 4z: Tools claimables readiness, pure reads mirroring each
// handler. Scan mirrors validateRadarAddress first, with blank,
// seed-shaped, key-shaped and malformed pastes incomplete and never
// echoed; ready speaks the exact standing of this build's scan call
// (no RPC configured, so eligibility stays unknown, never zero).
// Open checker speaks the external browser step, the exact URL and
// that the pasted address does not ride along, before the tap.
export interface ClaimablesReadiness { state: 'ready' | 'incomplete'; subject: string; detail: string; }
export const shortRadarAddress = (a: string) => (a.length > 12 ? `${a.slice(0, 6)}...${a.slice(-4)}` : a);
export function scanClaimablesReadiness(address: string, checkers: ClaimChecker[] = CLAIM_CHECKERS, shownResultCount = 0): ClaimablesReadiness {
  const subject = 'claimables radar';
  const trimmed = (address || '').trim();
  if (!trimmed) return { state: 'incomplete', subject, detail: `paste a public 0x wallet address first, 0x plus ${RADAR_ADDRESS_HEX_CHARS} hex characters; never a seed phrase or private key, the radar is read-only and needs neither; nothing is scanned` };
  const words = trimmed.split(/\s+/).length;
  if (words >= RADAR_SEED_SHAPED_MIN_WORDS) return { state: 'incomplete', subject, detail: `the pasted text is ${words} words and looks like a seed phrase; the hub never takes, stores, or sends seeds, so clear it and paste only the public 0x address; nothing is scanned` };
  if (new RegExp(`^(0x)?[0-9a-fA-F]{${RADAR_PRIVATE_KEY_HEX_CHARS}}$`).test(trimmed)) return { state: 'incomplete', subject, detail: `the pasted text is ${RADAR_PRIVATE_KEY_HEX_CHARS} hex characters and looks like a private key; the hub never takes, stores, or sends keys, so clear it and paste only the public 0x address; nothing is scanned` };
  if (!ADDRESS.test(trimmed)) return { state: 'incomplete', subject, detail: `${trimmed.length} characters pasted; an address is 0x plus ${RADAR_ADDRESS_HEX_CHARS} hex characters, ${RADAR_ADDRESS_HEX_CHARS + 2} in all; nothing is scanned` };
  const official = checkers.filter((c) => c.kind === 'official-checker').length;
  const probes = checkers.length - official;
  return { state: 'ready', subject, detail: `read-only scan for public address ${shortRadarAddress(trimmed.toLowerCase())} across ${checkers.length} registered checkers, ${official} official checker and ${probes} onchain probe; this build configures no RPC, so every result reads unknown until checked officially, unknown is not zero and no amount is claimed or implied; ${shownResultCount ? `replaces the ${shownResultCount} results shown` : 'first scan this visit'}; the radar never claims, signs, or connects a wallet` };
}
export function openOfficialCheckerReadiness(checker: ClaimChecker, resultStatus?: ClaimableStatus): ClaimablesReadiness {
  const subject = `official checker; ${checker.name} outside the hub`;
  if (!checker.url.startsWith('https://')) return { state: 'incomplete', subject, detail: 'the registered checker route is not an https address, so it is not opened from here; verify the official domain yourself, empty burner only' };
  return { state: 'ready', subject, detail: `leaves the hub and opens ${checker.url} in your browser, chain ${checker.chainId}, route verified ${checker.verifiedAtIso.slice(0, 10)}; radar standing ${resultStatus ? resultStatus : 'not scanned yet'}, eligibility unconfirmed until the checker itself reads it; your pasted address does not ride along in the link; verify the domain yourself before connecting any wallet, empty burner only for airdrop quests, and sign your own claim there only after verifying the contract; the hub never claims, signs, or connects a wallet` };
}
