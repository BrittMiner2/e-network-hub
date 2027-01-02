// E Play Rewards screens (Jan 1, 2027 sprint lane 1): Earn, Quests,
// Cashout, Pool coverage, wired to the rewards.ts ledger. Honest gated
// states throughout: no ad network, offerwall, sponsor, or payout provider
// is connected, the pool starts at $0, and every button runs the real
// ledger check so the exact gate surfaces instead of fake earnings.
// Local prototype ledger only; a device balance is not payout-grade and
// no money moves from this screen.
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Chip, GlowCard, PillButton, SectionHeader } from './design/components';
import { Anchor } from './scrollAnchors';
import { palette } from './design/tokens';
import { loadNamedJson, writeNamedJson } from './storage';
import {
  ANTI_BOT_RULES, DISCLOSURE, LOCAL_USER_ID, MAX_PLAYTIME_RP_PER_DAY,
  MAX_REWARDED_ADS_PER_DAY, MIN_POOL_COVERAGE, RAILS, RP_PER_DOLLAR,
  SPONSOR_QUEST_CATALOG, SPONSOR_TIERS, Rail, RewardState,
  cashoutIntent, checkCashout, earnPlaytime, earnSponsorQuest,
  normalizeRewardState, rewardsSummary, serializeRewardState,
} from './rewards';
import {
  EMPTY_PROVIDER_CONFIG, REWARDED_PLACEMENTS, createGatedRewardsProviders,
} from './rewardsProviders';
import {
  RewardsSyncState, applyRewardsSnapshot, createRewardsClient, displayBalance,
  fetchRewardsSnapshot, initialRewardsSync, integrityPlainCopy, rewardsSyncLabel,
} from './rewardsClient';
import {
  RewardsAuthState, createRewardsAuthManager, refreshGracePlainCopy, rewardsAuthPlainLabel,
  unavailableInstallIdStore, unavailableTokenStore,
} from './rewardsAuth';

const REWARDS_FILE = 'e-network-rewards.json';
const GOLD = palette.gold; const EMERALD = palette.emerald;
const CYAN = palette.cyan; const MAGENTA = palette.magenta; const VIOLET = palette.violet;

type SubTab = 'Earn' | 'Quests' | 'Cashout' | 'Pool';
const SUB_TABS: SubTab[] = ['Earn', 'Quests', 'Cashout', 'Pool'];
const RAIL_LABELS: Record<Rail, string> = {
  'gift-card': 'Gift card', 'cash-app': 'Cash App', paypal: 'PayPal', 'crypto-stablecoin': 'Crypto stablecoin',
};

const Row = React.memo(function Row(props: { left: string; right: string; color?: string }) {
  return (
    <View style={s.row}>
      <Text style={s.rowLeft}>{props.left}</Text>
      <Text style={[s.rowRight, { color: props.color ?? GOLD }]}>{props.right}</Text>
    </View>
  );
});

export function RewardsScreen() {
  const [sub, setSub] = useState<SubTab>('Earn');
  const [state, setState] = useState<RewardState>(() => normalizeRewardState(loadNamedJson(REWARDS_FILE)));
  const [note, setNote] = useState('Prototype ledger on this device. No ad network, sponsor, offerwall, or payout provider is connected yet; balances here are not payout-grade and no earnings are guaranteed.');
  const [rail, setRail] = useState<Rail>('gift-card');
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const nowIso = new Date().toISOString();
  const today = nowIso.slice(0, 10);
  // Lane 4j: summary caps are daily, so memo on state + day; provider
  // gates read a constant config and evaluate once per mount.
  const sum = useMemo(() => rewardsSummary(state, LOCAL_USER_ID, nowIso), [state, today]); // eslint-disable-line react-hooks/exhaustive-deps
  // Apps lane B: the screen calls real provider objects; they are gated
  // implementations (no SDK bundled) that fail closed with exact gates.
  const providers = useMemo(() => createGatedRewardsProviders(EMPTY_PROVIDER_CONFIG), []);
  const gates = providers.gates;

  const persist = (next: RewardState, message: string) => {
    const copy = serializeRewardState(next);
    setState(copy);
    writeNamedJson(REWARDS_FILE, copy);
    setNote(message);
  };
  // Mutating ledger calls run on a copy; result (or exact gate error) shows.
  const attempt = (fn: (draft: RewardState) => { ok: boolean; error?: string }, okMessage: string) => {
    const draft = serializeRewardState(state);
    const r = fn(draft);
    if (r.ok) persist(draft, okMessage);
    else setNote(r.error ?? 'That action is gated right now.');
  };

  const cashoutCheck = useMemo(() => checkCashout(state, LOCAL_USER_ID, rail, ageConfirmed, false, 0), [state, rail, ageConfirmed]);
  // Lane 1c/1e server + auth wire: config comes from
  // EXPO_PUBLIC_EPLAY_API_URL at bundle time. Unset in every current
  // build, so this stays local-only and makes zero requests. The auth
  // manager rides the unavailable token store until expo-secure-store
  // lands (gated native work), so sign-in reads gated in plain words
  // and no token ever touches the plain device-file save. Balance is
  // attempted when a server is configured: with no session the client
  // answers signed-out without a request, and the label says so.
  const auth = useMemo(() => createRewardsAuthManager({
    store: unavailableTokenStore(), installIdStore: unavailableInstallIdStore() }), []);
  const client = useMemo(() => createRewardsClient({
    getAuthToken: () => auth.getAccessToken(),
    onUnauthorized: () => auth.handleUnauthorized(),
  }), [auth]);
  const [authState, setAuthState] = useState<RewardsAuthState>(() => auth.getState());
  const [sync, setSync] = useState<RewardsSyncState>(() => initialRewardsSync(client.config));
  const refreshSync = useCallback(async () => {
    if (!client.config.configured) return;
    const snap = await fetchRewardsSnapshot(client, true);
    setSync((prev) => applyRewardsSnapshot(prev, snap, Date.now()));
    setAuthState(auth.getState());
  }, [client, auth]);
  useEffect(() => {
    void auth.init().then(setAuthState);
    void refreshSync();
  }, [auth, refreshSync]);
  const shownBalance = displayBalance(sum.balanceRp, sync);

  const watchAd = async (placementId: string) => {
    if (!client.config.configured) {
      const r = await providers.mediation.showRewarded(placementId, LOCAL_USER_ID);
      setNote(r.error ?? 'No mediation provider is connected; nothing credited.');
      return;
    }
    const r = await client.createAdSession(placementId);
    if (r.ok) {
      const verdict = integrityPlainCopy(r.data.integrity, 'earn');
      setNote(`Ad session bound on the server for ${r.data.rp} RP. ${verdict.headline} ${verdict.body} The ad SDK itself is still provider-gated, so no ad plays and nothing credits until a network is connected and its signed callback lands.`);
    } else if (r.integrity) {
      const verdict = integrityPlainCopy(r.integrity, 'earn');
      setNote(`Ad session not created. ${verdict.headline} ${verdict.body}`);
    } else {
      setNote(`Ad session not created: ${r.error}`);
    }
    setAuthState(auth.getState());
  };

  const requestCashout = async () => {
    if (!client.config.configured) {
      const payout = await providers.payout.requestPayout({
        userId: LOCAL_USER_ID, rail, dollars: cashoutCheck.dollars,
        feeDollars: cashoutCheck.feeDollars, payoutIdentityRef: 'none-on-file',
      });
      attempt((d) => {
        const r = cashoutIntent(d, LOCAL_USER_ID, rail, ageConfirmed, false, 0, nowIso);
        return r.ok ? { ok: true } : { ok: false, error: r.error };
      }, `Cashout intent recorded in the prototype ledger only. ${payout.error ?? 'No money moved.'}`);
      return;
    }
    const r = await client.requestCashout({ rail, ageVerified18: ageConfirmed, taxInfoOnFile: false, yearToDateDollars: 0 });
    if (r.ok) {
      setNote('Cashout intent recorded on the server. No money moves until the payout provider pays it.');
    } else if (r.integrity) {
      const verdict = integrityPlainCopy(r.integrity, 'cashout');
      setNote(`${verdict.headline} ${verdict.body}`);
    } else {
      setNote(`Cashout not recorded: ${r.error}`);
    }
    setAuthState(auth.getState());
    void refreshSync();
  };

  return (
    <View>
      <Anchor id="e-play-rewards"><Text style={s.hero}>E PLAY REWARDS</Text></Anchor>
      <Text style={s.tagline}>Play, earn Reward Points at a published rate; funded by ads and sponsors, never promised.</Text>
      <View style={s.chipRow}>
        <Chip label={`${shownBalance.rp} RP; ${shownBalance.label}`} accent={GOLD} />
        <Chip label={`1,000 RP = $1.00 locked at earn`} accent={EMERALD} />
        <Chip label="18+ cashout" accent={MAGENTA} />
      </View>
      <View accessibilityRole="tablist" style={s.subBar}>
        {SUB_TABS.map((t) => (
          <Pressable key={t} onPress={() => setSub(t)} accessibilityRole="tab" accessibilityState={{ selected: sub === t }} accessibilityLabel={`Rewards ${t}`} style={[s.subBtn, sub === t && s.subBtnActive]}>
            <Text style={[s.subText, sub === t && s.subActive]}>{t}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={s.note} accessibilityLiveRegion="polite">{note}</Text>

      {sub === 'Earn' && (
        <View>
          <SectionHeader label="EARN; OPT-IN ONLY" accent={EMERALD} />
          <GlowCard title="REWARDED ADS; PROVIDER GATED" accent={EMERALD}>
            <Row left="Ads watched today" right={`${sum.adsToday} / ${MAX_REWARDED_ADS_PER_DAY} cap`} color={EMERALD} />
            <Row left="Player share where network policy allows cashable RP" right="50% of net" color={EMERALD} />
            <Text style={s.note}>Policy line, plain and exact: Google-served rewarded ads may never reward cash, crypto, or gift cards, so Google placements can only pay in-app boosts. Cashable RP from ads needs a network whose terms allow it, confirmed in writing before launch.</Text>
            {REWARDED_PLACEMENTS.map((p) => (
              <View key={p.id}>
                <Text style={s.line}>{p.label}; {p.optInCopy}</Text>
                <PillButton label={`Watch ad; ${p.label} (not connected)`} accent={EMERALD}
                  onPress={() => { void watchAd(p.id); }} />
              </View>
            ))}
          </GlowCard>
          <GlowCard title="PLAYTIME; POOL-SOLVENCY GATED" accent={CYAN}>
            <Row left="Playtime RP today" right={`${sum.playtimeRpToday} / ${MAX_PLAYTIME_RP_PER_DAY} cap`} color={CYAN} />
            <Row left="Rate" right="1 RP per 5 active minutes" color={CYAN} />
            <Text style={s.note}>Playtime points issue only while pool coverage stays at or above {MIN_POOL_COVERAGE}x. Below that, issuance pauses instead of devaluing points already earned.</Text>
            <PillButton label="Claim 30 minutes playtime (6 RP)" accent={CYAN}
              onPress={() => attempt((d) => earnPlaytime(d, LOCAL_USER_ID, 30, `playtime:${nowIso}`, nowIso), 'Playtime RP credited to the prototype ledger.')} />
          </GlowCard>
          <GlowCard title="OFFERWALL; PARTNER GATED" accent={VIOLET}>
            <Text style={s.line}>Partner-game milestones are where $0.50-$5 rewards honestly come from: the partner pays per completion, 65% of publisher-net credits as RP after the postback clears its hold window.</Text>
            <PillButton label="Open offerwall (not connected)" accent={VIOLET}
              onPress={() => { void providers.offerwall.openWall(LOCAL_USER_ID).then((r) => setNote(r.error ?? 'Offerwall not connected; nothing credited.')); }} />
          </GlowCard>
        </View>
      )}

      {sub === 'Quests' && (
        <View>
          <SectionHeader label="SPONSOR QUESTS; FIXED REWARD UPFRONT" accent={GOLD} />
          {SPONSOR_QUEST_CATALOG.map((q) => {
            const claimed = sum.claimedQuestIds.includes(q.id);
            return (
              <GlowCard key={q.id} title={`${q.title.toUpperCase()}; ${q.fixedRp} RP`} accent={GOLD}>
                <Row left="Sponsor" right={q.sponsorLabel} color={GOLD} />
                <Row left="Status" right={claimed ? 'claimed' : q.status} color={claimed ? EMERALD : MAGENTA} />
                <Text style={s.line}>{q.requirement}</Text>
                <Text style={s.note}>{q.holdNote} Reward is fixed and disclosed before you start; it never floats down after.</Text>
                <PillButton label={claimed ? 'Already claimed' : `Claim ${q.fixedRp} RP`} accent={GOLD} disabled={claimed}
                  onPress={() => attempt((d) => earnSponsorQuest(d, LOCAL_USER_ID, q.id, q.fixedRp, nowIso), `${q.fixedRp} RP credited to the prototype ledger.`)} />
              </GlowCard>
            );
          })}
          <GlowCard title="SPONSOR TIERS; POOL FUNDED FIRST" accent={EMERALD}>
            {SPONSOR_TIERS.map((t) => (
              <Row key={t.id} left={`${t.name}; ${t.perks}`} right={`$${t.monthlyDollars}/mo; ${t.poolSharePct}% to pool`} color={EMERALD} />
            ))}
            <Text style={s.note}>Sponsorship is labelled, quest rewards are funded in the pool before they are offered, and no sponsor buys a promise of player earnings.</Text>
          </GlowCard>
        </View>
      )}

      {sub === 'Cashout' && (
        <View>
          <SectionHeader label="CASHOUT; PROVIDER GATED" accent={MAGENTA} />
          <GlowCard title="BALANCE AND RAILS" accent={MAGENTA}>
            <Row left="Balance" right={`${sum.balanceRp} RP = $${sum.balanceDollars.toFixed(3)}`} color={GOLD} />
            <View accessibilityRole="radiogroup" accessibilityLabel="Cashout rail">
            {(Object.keys(RAILS) as Rail[]).map((r) => (
              <Pressable key={r} onPress={() => setRail(r)} accessibilityRole="radio" accessibilityState={{ selected: rail === r }} accessibilityLabel={`${RAIL_LABELS[r]} cashout, minimum $${RAILS[r].minDollars.toFixed(2)}`} style={[s.railBtn, rail === r && s.railActive]}>
                <Text style={[s.railText, rail === r && s.railTextActive]}>
                  {RAIL_LABELS[r]}; min ${RAILS[r].minDollars.toFixed(2)}; fee {(RAILS[r].providerFeePct * 100).toFixed(0)}% absorbed from margin, disclosed here
                </Text>
              </Pressable>
            ))}
            </View>
            <Text style={s.note}>{RAILS[rail].note}</Text>
            <PillButton label={ageConfirmed ? '18+ confirmed for this check; tap to undo' : 'Confirm I am 18 or older'} accent={MAGENTA}
              onPress={() => { setAgeConfirmed(!ageConfirmed); setNote(ageConfirmed ? 'Age confirmation cleared.' : 'Age noted for this prototype check. Production verifies age through the payout provider at cashout; no face scan.'); }} />
            <Row left="Cashout check" right={cashoutCheck.ok ? `ready; $${cashoutCheck.dollars.toFixed(2)} + $${cashoutCheck.feeDollars.toFixed(2)} fee` : 'blocked; see below'} color={cashoutCheck.ok ? EMERALD : MAGENTA} />
            {!cashoutCheck.ok && <Text style={s.note}>{cashoutCheck.error}</Text>}
            <Text style={s.note}>Tax information is collected by the payout provider only at $600/year (W-9/1099). Cashout here records a prototype intent only; no money moves until a payout provider is approved and connected.</Text>
            <PillButton label={`Request ${RAIL_LABELS[rail]} cashout intent`} accent={MAGENTA}
              onPress={() => { void requestCashout(); }} />
          </GlowCard>
        </View>
      )}

      {sub === 'Pool' && (
        <View>
          <SectionHeader label="REWARD POOL; TRANSPARENT COVERAGE" accent={CYAN} />
          <GlowCard title="SERVER LEDGER; HONEST SYNC STATE" accent={CYAN}>
            <Row left="Sync mode" right={sync.mode} color={sync.mode === 'server-live' ? EMERALD : MAGENTA} />
            <Row left="Account" right={authState.mode} color={authState.mode === 'signed-in' ? EMERALD : MAGENTA} />
            <Text style={s.note}>{rewardsAuthPlainLabel(authState)}</Text>
            {sync.health && <Row left="Sign-in providers" right={`google ${sync.health.googleConfigured ? 'on' : 'gated'}; email link ${sync.health.magicLinkConfigured ? 'on' : 'gated'}; device check ${sync.health.integrityRequired ? 'required' : 'not required yet'}`} color={CYAN} />}
            {authState.mode === 'signed-in'
              ? <PillButton label="Sign out on this device" accent={MAGENTA}
                  onPress={() => { void auth.logout().then((st) => { setAuthState(st); setNote(rewardsAuthPlainLabel(st)); void refreshSync(); }); }} />
              : <PillButton label="Sign in (gated in this build)" accent={MAGENTA}
                  onPress={() => setNote(`${rewardsAuthPlainLabel(authState)} Gates: Google and email providers, secure storage in the app, then the server ledger goes live.`)} />}
            <Row left="Balance source" right={shownBalance.label} color={shownBalance.source === 'server' ? EMERALD : GOLD} />
            {sync.pool && <Row left="Server pool" right={`$${sync.pool.poolDollars.toFixed(2)}; coverage ${sync.pool.coverage === null ? 'no liability yet' : `${sync.pool.coverage.toFixed(2)}x`}`} color={CYAN} />}
            {sync.health && <Row left="Server payouts" right={sync.health.payoutEnabled ? 'enabled' : 'gated'} color={sync.health.payoutEnabled ? EMERALD : MAGENTA} />}
            {sync.health && <Text style={s.note}>{refreshGracePlainCopy(sync.health.refreshGraceMs)} Session generation {authState.generation === null ? 'not reported by this server yet' : authState.generation}; device binding {authState.deviceBound ? 'on for this install' : 'not in this build yet'}.</Text>}
            <Text style={s.note}>{rewardsSyncLabel(sync, Date.now())} Local RP and server RP are never added together.</Text>
            <PillButton label={client.config.configured ? 'Refresh server pool and health' : 'Server not configured in this build'} accent={CYAN}
              onPress={() => { if (client.config.configured) void refreshSync(); else setNote(client.config.reason); }} />
          </GlowCard>
          <GlowCard title="POOL COVERAGE" accent={CYAN}>
            <Row left="Pool funded from revenue received" right={`$${sum.poolDollars.toFixed(2)}`} color={CYAN} />
            <Row left="Outstanding RP liability" right={`$${sum.liabilityDollars.toFixed(3)}`} color={CYAN} />
            <Row left="Coverage ratio" right={Number.isFinite(sum.coverage) ? `${sum.coverage.toFixed(2)}x` : 'no liability yet'} color={sum.issuancePaused ? MAGENTA : EMERALD} />
            <Row left="Playtime issuance" right={sum.issuancePaused ? `paused below ${MIN_POOL_COVERAGE}x` : 'open'} color={sum.issuancePaused ? MAGENTA : EMERALD} />
            <Text style={s.note}>The pool funds only from money actually received: 50% of net ad revenue, 70% of sponsor quest fees, 50% of sponsor tiers, 65% of offerwall publisher-net. If coverage falls, issuance pauses; earned RP keeps full value at {RP_PER_DOLLAR} RP = $1.00.</Text>
          </GlowCard>
          <GlowCard title="PROVIDER GATES; NOTHING CONNECTED" accent={VIOLET}>
            {gates.map((g) => (
              <Row key={g.id} left={`${g.name} (${g.kind})`} right={g.liveEnabled ? 'live' : `${g.missing.length} gates open`} color={g.liveEnabled ? EMERALD : MAGENTA} />
            ))}
            <Text style={s.note}>First open gates: provider account approval, SSV/postback server, server ledger, legal review, Google Play policy review. Config IDs alone never enable a provider.</Text>
          </GlowCard>
          <GlowCard title="LEDGER; THIS DEVICE" accent={GOLD}>
            <Row left="Entries" right={String(sum.entryCount)} color={GOLD} />
            {state.entries.slice(-8).reverse().map((e) => (
              <Row key={e.id + e.ref} left={`${e.source}; ${e.atIso.slice(0, 10)}`} right={`${e.deltaRp > 0 ? '+' : ''}${e.deltaRp} RP`} color={e.deltaRp > 0 ? EMERALD : MAGENTA} />
            ))}
            {sum.entryCount === 0 && <Text style={s.note}>No entries yet. The first credit needs a funded pool or a cleared provider callback.</Text>}
          </GlowCard>
          <GlowCard title="ANTI-BOT AND DISCLOSURE" accent={EMERALD}>
            {ANTI_BOT_RULES.map((r) => <Text key={r} style={s.line}>{r}</Text>)}
            <Text style={s.note}>{DISCLOSURE} Reward Points are separate from E Points; RP never converts to ENET and E Points never cash out.</Text>
          </GlowCard>
        </View>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  hero: { color: palette.goldBright, fontSize: 34, fontWeight: '900', letterSpacing: 1.5, lineHeight: 38 },
  tagline: { color: EMERALD, fontSize: 16, fontWeight: '700', lineHeight: 22, marginTop: 6 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
  subBar: { flexDirection: 'row', marginTop: 16, gap: 6 },
  subBtn: { flex: 1, minHeight: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 999, borderWidth: 1, borderColor: palette.line, backgroundColor: palette.bgRaised, paddingHorizontal: 4 },
  subBtnActive: { backgroundColor: palette.cardRaised, borderColor: GOLD },
  subText: { color: palette.muted, fontSize: 13, fontWeight: '800' },
  subActive: { color: GOLD },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 6, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: palette.line },
  rowLeft: { color: palette.text, fontSize: 15, fontWeight: '600', lineHeight: 21, flexShrink: 1, paddingRight: 12 },
  rowRight: { fontSize: 14, fontWeight: '800', flexShrink: 1, textAlign: 'right', paddingLeft: 12 },
  line: { color: palette.text, fontSize: 15, lineHeight: 22, paddingVertical: 3 },
  note: { color: palette.muted, fontSize: 13, lineHeight: 19, marginTop: 8 },
  railBtn: { borderWidth: 1, borderColor: palette.line, borderRadius: 14, padding: 12, minHeight: 52, justifyContent: 'center', marginTop: 8, backgroundColor: palette.bgRaised },
  railActive: { borderColor: MAGENTA, backgroundColor: palette.cardRaised },
  railText: { color: palette.muted, fontSize: 14, fontWeight: '700', lineHeight: 19 },
  railTextActive: { color: palette.text },
});
