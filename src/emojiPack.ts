// E Network Emoji/Sticker Pack v1 (Dec 31, 2026). 16 original designs,
// bundled locally from the pack Aerick owns (assets/emoji, 128px PNG set).
// Truth first, same as the pack install guide: Android has no system-wide
// custom Unicode emoji slot, so these are sticker/emoji images. They work
// where an app accepts stickers/images or server emoji. This module is
// pure catalog + copy/share text + install routes; it installs nothing,
// uploads nothing, and claims no keyboard. The E Keyboard input-method
// build stays a named future gate, never a present feature.

export interface EmojiEntry {
  id: string;
  name: string;
  /** Discord server-emoji name, snake_case, used as :name: once uploaded. */
  discordName: string;
  /** Bundled asset file under assets/emoji. */
  file: string;
  meaning: string;
  keywords: string;
}

export const EMOJI_PACK: EmojiEntry[] = [
  { id: 'e-gold', name: 'E Gold', discordName: 'e_gold', file: '01-e-gold.png', meaning: 'The mark itself; golden touch, standard raised.', keywords: 'e gold logo mark midas' },
  { id: 'delta-change', name: 'Delta Change', discordName: 'delta_change', file: '02-delta-change.png', meaning: 'Change measured, not wished for; the delta is the proof.', keywords: 'delta change difference growth' },
  { id: 'function-wave', name: 'Function Wave', discordName: 'function_wave', file: '03-function-wave.png', meaning: 'The function applied; input in, elevation out.', keywords: 'function wave math apply' },
  { id: 'top-layer', name: 'Top Layer', discordName: 'top_layer', file: '04-top-layer.png', meaning: '#~ top layer; acceleration above every held gate.', keywords: 'top layer aabds acceleration hash tilde' },
  { id: 'command-go', name: 'Command Go', discordName: 'command_go', file: '05-command-go.png', meaning: '~# command; the order given and moving.', keywords: 'command go order execute tilde hash' },
  { id: 'stage-e', name: 'Stage E', discordName: 'stage_e', file: '06-stage-e.png', meaning: 'The stage is always his; #~stAGE.', keywords: 'stage spotlight show performance aerickm' },
  { id: 'turtle-speed', name: 'Turtle Speed', discordName: 'turtle_speed', file: '07-turtle-speed.png', meaning: 'Slow is smooth, smooth is fast; never chase.', keywords: 'turtle speed patience slow steady' },
  { id: 'money-energy', name: 'Money Energy', discordName: 'money_energy', file: '08-money-energy.png', meaning: 'Money is energy harnessed; the object is only a reference.', keywords: 'money energy wealth cash flow doughdirty aerickm' },
  { id: 'magick-spark', name: 'Magick Spark', discordName: 'magick_spark', file: '09-magick-spark.png', meaning: 'Intention plus daily action; the spark that starts it.', keywords: 'magick spark intention ritual' },
  { id: 'chain-break', name: 'Chain Break', discordName: 'chain_break', file: '10-chain-break.png', meaning: 'The imposed box broken; a useful defect against a wrong effect.', keywords: 'chain break free liberation de' },
  { id: 'ascendance', name: 'Ascendance', discordName: 'ascendance', file: '11-ascendance.png', meaning: 'Always a way up; ascendance in our control.', keywords: 'ascendance rise up elevation climb' },
  { id: 'watchful-eye', name: 'Watchful Eye', discordName: 'watchful_eye', file: '12-watchful-eye.png', meaning: 'We are always watching; witness before verdict.', keywords: 'eye watch witness watching' },
  { id: 'heart-e', name: 'Heart E', discordName: 'heart_e', file: '13-heart-e.png', meaning: 'Love as a faction; wealth, love, power, peace.', keywords: 'heart love care faction' },
  { id: 'laugh-e', name: 'Laugh E', discordName: 'laugh_e', file: '14-laugh-e.png', meaning: 'The laugh that keeps the grind human.', keywords: 'laugh funny joy humor' },
  { id: 'fire-e', name: 'Fire E', discordName: 'fire_e', file: '15-fire-e.png', meaning: 'Heat applied on purpose; DoughDirty energy.', keywords: 'fire heat hot bars doughdirty' },
  { id: 'moon-e', name: 'Moon E', discordName: 'moon_e', file: '16-moon-e.png', meaning: 'After Hours; crypto never sleeps, neither does discipline.', keywords: 'moon night after hours sleep' },
];

export const EMOJI_TRUTH =
  'These are custom sticker/emoji images, not new Unicode characters; Android has no system-wide custom Unicode emoji slot. ' +
  'They work where an app accepts stickers/images or server emoji. No E Keyboard is installed by this app yet; ' +
  'that input-method build is a future gate needing Aerick enable/select taps and store review.';

export interface EmojiInstallRoute {
  app: string;
  files: string;
  steps: string;
  gate: string;
}

// Routes mirror the pack INSTALL-GUIDE exactly; every upload/import tap is
// Aerick's or the server admin's, never this app's.
export const EMOJI_INSTALL_ROUTES: EmojiInstallRoute[] = [
  {
    app: 'Discord',
    files: 'discord-128 PNG (the set bundled in this app)',
    steps: 'Server Settings, Emoji, Upload Emoji, choose the file, name it the Discord name shown here.',
    gate: 'Requires Manage Expressions/Emoji permission in that server; Nitro rules govern use elsewhere.',
  },
  {
    app: 'WhatsApp',
    files: 'whatsapp-512 WebP plus tray-icon-96.png, from the full pack',
    steps: 'Chat, sticker icon, + / Create, choose images, add to pack; or a sticker-maker app importing the folder as one pack.',
    gate: 'Review any maker app permissions before installing it; Aerick taps add.',
  },
  {
    app: 'Telegram',
    files: 'telegram-512 WebP, from the full pack',
    steps: 'Open @Stickers bot, send /newpack, name it E Network, upload each WebP and assign an emoji, then /publish.',
    gate: 'Upload and publish taps are Aerick\u2019s in Telegram.',
  },
  {
    app: 'Gboard',
    files: 'png-512 or webp-512, from the full pack',
    steps: 'In a chat that accepts images, open Gboard, emoji/sticker icon, Stickers, then + / Create / My stickers if your version shows it.',
    gate: 'If your Gboard has no custom sticker import, use the app routes above; no keyboard is installed here.',
  },
];

export function emojiById(id: string): EmojiEntry | null {
  return EMOJI_PACK.find((e) => e.id === id) ?? null;
}

export function searchEmoji(query: string): EmojiEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return EMOJI_PACK.slice();
  const terms = q.split(/\s+/).filter(Boolean);
  return EMOJI_PACK.filter((e) => {
    const hay = `${e.name.toLowerCase()} ${e.discordName} ${e.meaning.toLowerCase()} ${e.keywords}`;
    return terms.every((t) => hay.includes(t));
  });
}

/** Text the share sheet sends. Honest scope: name, meaning, Discord code and
 *  install route. The bundled image file itself is not attached, because
 *  the system share sheet in this build shares text; the card says so. */
export function emojiShareText(entry: EmojiEntry): string {
  return [
    `E Network emoji pack; ${entry.name} (:${entry.discordName}: on Discord once uploaded)`,
    entry.meaning,
    `${EMOJI_PACK.length} original designs. Discord: Server Settings, Emoji, Upload Emoji (admin permission). WhatsApp, Telegram and Gboard routes use the full pack files.`,
    'Custom sticker images, not Unicode emoji; no keyboard installed. #AerickM #DoughDirty #TheENetwork',
    '; Aerick, The E Network',
  ].join('\n');
}

export function emojiPackSummary(): { count: number; discordNames: string[]; routes: number } {
  return {
    count: EMOJI_PACK.length,
    discordNames: EMOJI_PACK.map((e) => e.discordName),
    routes: EMOJI_INSTALL_ROUTES.length,
  };
}

// Lane 4p: emoji search empty state + spoken labels. Pure, so the
// no-match door is test-locked: every suggestion is verified against
// searchEmoji before it can render, same rule as the Finder chips.
const EMOJI_STARTERS = ['fire', 'moon', 'delta', 'stage', 'gold', 'eye'];

export function emojiSearchSuggestions(query: string): string[] {
  if (query.trim() && searchEmoji(query).length) return [];
  return EMOJI_STARTERS.filter((t) => searchEmoji(t).length > 0).slice(0, 6);
}

export function emojiSearchStatusLine(query: string, shown: number): string {
  if (!query.trim()) return `${shown} of ${EMOJI_PACK.length} designs shown. Or tap a starter search below; each one matches.`;
  if (shown === 0) return `No design matches "${query.trim()}". Try a suggestion below; each one matches, or clear the search to see all ${EMOJI_PACK.length}.`;
  return `${shown} of ${EMOJI_PACK.length} designs shown for "${query.trim()}".`;
}

// Lane 4ae: the emoji field itself speaks live query and match
// standing. Gate order mirrors searchEmoji exact: blank first (the
// whole pack shows), then no-match, then matches. The typed query
// is counted, never echoed, so a sensitive paste is never spoken.
export interface EmojiSearchFieldReadiness {
  state: 'blank' | 'matches' | 'no-match';
  label: string;
  hint: string;
}
export function emojiSearchFieldReadiness(query: string, shown: number): EmojiSearchFieldReadiness {
  const hint = 'Type a word like fire, moon, delta or stage. Matching designs appear below. Your query is counted, never echoed back.';
  const trimmed = query.trim();
  if (!trimmed) {
    return {
      state: 'blank', hint,
      label: `Search the emoji pack; blank, all ${shown} of ${EMOJI_PACK.length} designs shown; starter searches below each match`,
    };
  }
  const typed = `${trimmed.length} character${trimmed.length === 1 ? '' : 's'} typed, not echoed back`;
  if (shown === 0) {
    return {
      state: 'no-match', hint,
      label: `Search the emoji pack; ${typed}; no design matches in the ${EMOJI_PACK.length} design pack; suggestion searches below each match, or clear the search to see all ${EMOJI_PACK.length}`,
    };
  }
  return {
    state: 'matches', hint,
    label: `Search the emoji pack; ${typed}; ${shown} of ${EMOJI_PACK.length} designs shown below`,
  };
}

// Lane 4ac: emoji design tile pressable readiness. Selecting only
// moves the detail card below; nothing copies, shares or sends until
// the share button tap. Ready speaks Select, already-selected keeps
// its standing plain, visible tile label unchanged.
export interface EmojiDesignReadiness { state: 'ready' | 'incomplete'; verb: string; subject: string; detail: string; label: string; }
export function emojiDesignReadiness(entry: EmojiEntry, selected: boolean, currentName?: string): EmojiDesignReadiness {
  const verb = 'Select'; const subject = `${entry.name} emoji design`;
  const standing = selected
    ? 'already selected; tapping keeps it selected'
    : `switches the selection${currentName && currentName !== entry.name ? ` from ${currentName}` : ''} to this design`;
  const detail = `${standing}; ${entry.meaning} Discord code :${entry.discordName}: once uploaded; the detail card below shows the meaning, selectable code and share button for this design from the ${EMOJI_PACK.length} design pack; selecting copies, shares and sends nothing`;
  const label = selected ? `${subject}, selected; ${detail}` : `${verb} ${subject}; ${detail}`;
  return { state: 'ready', verb, subject, detail, label };
}
export function emojiDesignAccessibilityLabel(entry: EmojiEntry, selected: boolean, currentName?: string): string {
  return emojiDesignReadiness(entry, selected, currentName).label;
}

// Lane 4ab: emoji share readiness; the system share-sheet external
// step and text-only standing spoken before the tap.
export interface EmojiShareReadiness { state: 'ready' | 'incomplete'; verb: string; subject: string; detail: string; label: string; }
export function shareEmojiReadiness(entry: EmojiEntry | null): EmojiShareReadiness {
  const verb = 'Share';
  if (!entry) {
    const subject = 'emoji design';
    const detail = 'no design is selected; tap a design first; tapping now opens no share sheet and sends nothing';
    return { state: 'incomplete', verb, subject, detail, label: `${subject} not ready yet; ${detail}; tap explains what is missing` };
  }
  const subject = `${entry.name}; name, meaning, install route`;
  const detail = `opens the system share sheet outside the hub with text only: name, meaning, Discord code :${entry.discordName}: and install route for the ${EMOJI_PACK.length} design pack (${EMOJI_INSTALL_ROUTES.map((r) => r.app).join(', ')} routes); the image file itself is not attached in this build, send the pack files from your downloads where an app needs the file; nothing is sent until you choose a recipient in the sheet, and if the sheet does not open the Discord code above stays selectable to copy manually`;
  return { state: 'ready', verb, subject, detail, label: `${verb} ${subject}; ${detail}` };
}
