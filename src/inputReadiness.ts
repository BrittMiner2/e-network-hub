// Text field readiness (Lane 4ad, Jan 1 2027): every non-search field
// outside the shell speaks its standing before the tap lands. Pure
// reads only, no domain imports, so this module stays lazy behind the
// E School and Watchlist tabs and never pulls a heavy lane with it.
// Call sites pass the single-source constants their handler already
// reads (bounds, caps, address shape, fee and reserve figures), so the
// spoken standing and the handler gate can never drift apart. One
// smooth shape everywhere: field name, exact standing, then the paired
// button that does the committing; typing alone commits nothing, and
// typed or pasted text is counted, never echoed back.

export type InputStandingState = 'ready' | 'incomplete' | 'locked';

export interface InputReadiness {
  state: InputStandingState;
  label: string;
  hint: string;
  disabled: boolean;
}

const chars = (n: number) => `${n} character${n === 1 ? '' : 's'}`;

// Name, question and pasted-code fields. Blank standing and its state
// come from the caller because handlers differ: some fields refuse a
// blank (profile name, import code), some ride a default (alliance
// name, coach and insights questions). Min and cap mirror the handler
// validator order: too short first, then the cap the name lands under.
export function textInputReadiness(opts: {
  name: string;
  value: string;
  commit: string;
  guidance: string;
  blankStanding: string;
  blankState?: InputStandingState;
  minChars?: number;
  maxChars?: number;
  locked?: boolean;
  lockedStanding?: string;
}): InputReadiness {
  if (opts.locked) {
    return {
      state: 'locked',
      disabled: true,
      label: `${opts.name}; ${opts.lockedStanding ?? 'locked right now'}; ${opts.commit}`,
      hint: opts.guidance,
    };
  }
  const trimmed = opts.value.trim();
  if (!trimmed) {
    return {
      state: opts.blankState ?? 'incomplete',
      disabled: false,
      label: `${opts.name}; ${opts.blankStanding}; ${opts.commit}`,
      hint: opts.guidance,
    };
  }
  let standing = `${chars(trimmed.length)} typed, not echoed back`;
  let state: InputStandingState = 'ready';
  if (opts.minChars !== undefined && trimmed.length < opts.minChars) {
    state = 'incomplete';
    standing += `, needs at least ${chars(opts.minChars)} before the button below can use it`;
  } else if (opts.maxChars !== undefined && trimmed.length > opts.maxChars) {
    standing += `, over the ${opts.maxChars} character cap, so it lands capped at ${opts.maxChars} characters exactly as the handler reads it`;
  } else if (opts.maxChars !== undefined) {
    standing += `, inside the ${opts.maxChars} character cap`;
  }
  return { state, disabled: false, label: `${opts.name}; ${standing}; ${opts.commit}`, hint: opts.guidance };
}

// Public 0x address fields. Gate order mirrors validateWatchAddress
// and the claimables radar read exact: blank first, seed-shaped word
// count second, private-key hex third, malformed shape last. A seed
// or key paste is named by shape and count only, never echoed, and
// the field never speaks a ready standing for either one.
export function addressInputReadiness(opts: {
  name: string;
  value: string;
  commit: string;
  guidance: string;
  hexChars: number;
  seedWords: number;
  keyHexChars: number;
  blankStanding: string;
  validStanding: string;
}): InputReadiness {
  const a = opts.value.trim();
  const shape = `a public address is 0x plus ${opts.hexChars} hex characters, ${opts.hexChars + 2} in all`;
  if (!a) {
    return { state: 'incomplete', disabled: false, label: `${opts.name}; ${opts.blankStanding}; ${shape}; ${opts.commit}`, hint: opts.guidance };
  }
  const words = a.split(/\s+/).length;
  if (words >= opts.seedWords) {
    return { state: 'incomplete', disabled: false, label: `${opts.name}; the pasted text is ${words} words and looks like a seed phrase; the hub never takes, stores or sends seeds, so clear it and paste only the public 0x address; ${opts.commit}`, hint: opts.guidance };
  }
  if (new RegExp(`^(0x)?[0-9a-fA-F]{${opts.keyHexChars}}$`).test(a)) {
    return { state: 'incomplete', disabled: false, label: `${opts.name}; the pasted text is ${opts.keyHexChars} hex characters and looks like a private key; the hub never takes, stores or sends keys, so clear it and paste only the public 0x address; ${opts.commit}`, hint: opts.guidance };
  }
  if (!new RegExp(`^0x[0-9a-fA-F]{${opts.hexChars}}$`).test(a)) {
    return { state: 'incomplete', disabled: false, label: `${opts.name}; ${chars(a.length)} pasted, not echoed back, and not an address shape yet; ${shape}; ${opts.commit}`, hint: opts.guidance };
  }
  return { state: 'ready', disabled: false, label: `${opts.name}; valid public address shape, ${chars(a.length)}, not echoed back; ${opts.validStanding}; ${opts.commit}`, hint: opts.guidance };
}

// Numeric fields. The parse mirrors the handler exact: whole-number
// fields read parseInt, money and price fields read parseFloat, and
// both ride the same or-zero landing the draft builders use, so what
// the field speaks is what the button will read. Gate order mirrors
// the validators: floor first, ceiling second, whole-multiple third,
// spendable balance last, the same climb quoteEnet makes.
export function numberInputReadiness(opts: {
  name: string;
  value: string;
  commit: string;
  guidance: string;
  parse: 'int' | 'float';
  unit: string;
  min?: number;
  minExclusive?: number;
  max?: number;
  multipleOf?: number;
  balance?: number;
  blankStanding?: string;
  blankState?: InputStandingState;
  validStanding?: (parsed: number) => string;
}): InputReadiness {
  const trimmed = opts.value.trim();
  if (!trimmed && opts.blankStanding) {
    return { state: opts.blankState ?? 'incomplete', disabled: false, label: `${opts.name}; ${opts.blankStanding}; ${opts.commit}`, hint: opts.guidance };
  }
  const parsed = (opts.parse === 'int' ? parseInt(trimmed, 10) : parseFloat(trimmed)) || 0;
  const reads = trimmed
    ? `${chars(trimmed.length)} typed, reads as ${parsed.toLocaleString()} ${opts.unit}`
    : `blank, reads as ${parsed.toLocaleString()} ${opts.unit}`;
  let problem: string | null = null;
  if (opts.minExclusive !== undefined && !(parsed > opts.minExclusive)) {
    problem = `needs more than ${opts.minExclusive.toLocaleString()} ${opts.unit} before the button below can use it`;
  } else if (opts.min !== undefined && parsed < opts.min) {
    problem = `needs at least ${opts.min.toLocaleString()} ${opts.unit} before the button below can use it`;
  } else if (opts.max !== undefined && parsed > opts.max) {
    problem = `over the ${opts.max.toLocaleString()} ${opts.unit} ceiling, bring it back inside the bounds`;
  } else if (opts.multipleOf !== undefined && parsed % opts.multipleOf !== 0) {
    problem = `needs a whole multiple of ${opts.multipleOf.toLocaleString()} ${opts.unit}`;
  } else if (opts.balance !== undefined && parsed > opts.balance) {
    problem = `over your spendable balance of ${opts.balance.toLocaleString()} ${opts.unit}`;
  }
  if (problem) {
    return { state: 'incomplete', disabled: false, label: `${opts.name}; ${reads}, ${problem}; ${opts.commit}`, hint: opts.guidance };
  }
  const extra = opts.validStanding ? `; ${opts.validStanding(parsed)}` : '';
  return { state: 'ready', disabled: false, label: `${opts.name}; ${reads}, inside the bounds${extra}; ${opts.commit}`, hint: opts.guidance };
}
