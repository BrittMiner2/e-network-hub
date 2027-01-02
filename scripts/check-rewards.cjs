// Tests for src/rewards.ts compiled to /tmp/rewards-check
const assert = require('assert');
const R = require('/tmp/rewards-check/rewards.js');
let n = 0; const t = (name, fn) => { fn(); n++; console.log('PASS', name); };
const iso = '2027-01-01T20:00:00.000Z';

t('ad earn is 50% share, SSV required, dedupe', () => {
  const s = R.newRewardState(10);
  assert.strictEqual(R.earnRewardedAd(s, 'u1', 0.02, false, 'a1', iso).ok, false);
  const r = R.earnRewardedAd(s, 'u1', 0.02, true, 'a1', iso); // $20 eCPM ad
  assert.strictEqual(r.rp, 10); // $0.01 = 10 RP
  assert.strictEqual(R.earnRewardedAd(s, 'u1', 0.02, true, 'a1', iso).ok, false);
});
t('daily ad cap anti-farming', () => {
  const s = R.newRewardState(10);
  for (let i = 0; i < 20; i++) assert.strictEqual(R.earnRewardedAd(s, 'u1', 0.02, true, 'a' + i, iso).ok, true);
  assert.strictEqual(R.earnRewardedAd(s, 'u1', 0.02, true, 'a20', iso).ok, false);
});
t('playtime pauses when pool insolvent, earned keep value', () => {
  const s = R.newRewardState(0);
  assert.strictEqual(R.earnPlaytime(s, 'u1', 60, 'p1', iso).ok, false);
  R.fundPool(s, 'sponsor-tier', 100); // $50 to pool
  const r = R.earnPlaytime(s, 'u1', 60, 'p1', iso);
  assert.strictEqual(r.rp, 12);
  assert.ok(R.poolCoverage(s) >= 1.2);
});
t('sponsor quest fixed, once, funded only', () => {
  const s = R.newRewardState(0);
  assert.strictEqual(R.earnSponsorQuest(s, 'u1', 'q1', 500, iso).ok, false);
  R.fundPool(s, 'sponsor-quest-fee', 10); // $7 pool
  assert.strictEqual(R.earnSponsorQuest(s, 'u1', 'q1', 500, iso).rp, 500);
  assert.strictEqual(R.earnSponsorQuest(s, 'u1', 'q1', 500, iso).ok, false);
});
t('cashout gates: age, minimum, tax, pool', () => {
  const s = R.newRewardState(100); s.balances.u1 = 400;
  assert.strictEqual(R.checkCashout(s, 'u1', 'gift-card', true, false, 0).ok, false); // $0.40 < $0.50
  s.balances.u1 = 500;
  assert.strictEqual(R.checkCashout(s, 'u1', 'gift-card', false, false, 0).ok, false);
  assert.strictEqual(R.checkCashout(s, 'u1', 'gift-card', true, false, 0).ok, true);
  assert.strictEqual(R.checkCashout(s, 'u1', 'crypto-stablecoin', true, false, 0).ok, false); // $1 min
  s.balances.u1 = 5000;
  assert.strictEqual(R.checkCashout(s, 'u1', 'cash-app', true, false, 599).ok, false); // tax gate
  assert.strictEqual(R.checkCashout(s, 'u1', 'cash-app', true, true, 599).ok, true);
});
t('cashout intent debits ledger and pool, no money moves', () => {
  const s = R.newRewardState(100); s.balances.u1 = 1000;
  const r = R.cashoutIntent(s, 'u1', 'cash-app', true, false, 0, iso);
  assert.strictEqual(r.ok, true); assert.strictEqual(r.intent.dollars, 1);
  assert.strictEqual(r.intent.feeDollars, 0.05);
  assert.strictEqual(s.balances.u1, 0);
  assert.ok(Math.abs(s.poolDollars - 98.95) < 1e-9);
});
t('economics: 1000 DAU, 8 ads/day, $16 eCPM', () => {
  const e = R.monthlyEconomics({ dau: 1000, rewardedAdsPerUserDay: 8, ecpm: 16, sponsorMonthly: 500 });
  assert.strictEqual(e.impressions, 240000);
  assert.strictEqual(e.adRevenue, 3840);
  assert.strictEqual(e.pool, 1920 + 250);
  assert.ok(Math.abs(e.perUserDay - 2170 / 1000 / 30) < 1e-9);
});
t('break-even eCPM for fixed 10 RP/ad at 40% margin', () => {
  const be = R.breakEvenEcpm(10, 0.4);
  assert.ok(Math.abs(be - 17.5) < 0.01, String(be)); // 1000*0.0105/0.6
});
t('fundPool shares', () => {
  const s = R.newRewardState(0);
  assert.strictEqual(R.fundPool(s, 'ad-net-revenue', 100), 50);
  assert.strictEqual(R.fundPool(s, 'sponsor-quest-fee', 100), 70);
  assert.strictEqual(R.fundPool(s, 'sponsor-tier', 100), 50);
  assert.strictEqual(s.poolDollars, 170);
});
console.log(`REWARDS TESTS ${n} PASS`);
// --- v2 payout maximization (appended Jan 1, 2027; counts continue) ---
t('v2 fatigue: ads past 8/day marginal 60%', () => {
  assert.strictEqual(R.effectiveRewardedAds(8), 8);
  assert.ok(Math.abs(R.effectiveRewardedAds(20) - 15.2) < 1e-9);
});
t('v2 geo mix blends eCPM down', () => {
  assert.ok(Math.abs(R.blendedEcpm(20, 1, 0.5) - 20) < 1e-9);
  assert.ok(R.blendedEcpm(20, 0.5, 0.5) < 13);
});
t('v2 scenarios ordered conservative<base<upside pool/user', () => {
  const c = R.revenueStackEconomics(R.PAYOUT_SCENARIOS.conservative);
  const b = R.revenueStackEconomics(R.PAYOUT_SCENARIOS.base);
  const u = R.revenueStackEconomics(R.PAYOUT_SCENARIOS.upside);
  assert.ok(c.poolPerUserMonth < b.poolPerUserMonth && b.poolPerUserMonth < u.poolPerUserMonth);
  assert.ok(Math.abs(c.poolPerUserMonth - 1.21) < 0.01, String(c.poolPerUserMonth));
  assert.ok(Math.abs(b.poolPerUserMonth - 3.75) < 0.01, String(b.poolPerUserMonth));
  assert.ok(Math.abs(u.poolPerUserMonth - 9.81) < 0.01, String(u.poolPerUserMonth));
  // pool never exceeds gross revenue: solvent by construction
  for (const e of [c, b, u]) assert.ok(e.poolPerUserMonth < e.grossPerUserMonth);
});
t('v2 player share tradeoff: ads 60->70% costs operator, pool +$0.47/user/mo base', () => {
  const b = JSON.parse(JSON.stringify(R.PAYOUT_SCENARIOS.base));
  const before = R.revenueStackEconomics(b);
  b.shares.ads = 0.7;
  const after = R.revenueStackEconomics(b);
  assert.ok(Math.abs((after.poolPerUserMonth - before.poolPerUserMonth) - 0.47) < 0.01);
  assert.ok(after.operatorGrossMonthly < before.operatorGrossMonthly);
});
console.log(`REWARDS TESTS TOTAL ${n} PASS`);
// --- sprint lane 1: UI wiring, offerwall ledger, provider gates ---
const P = require('/tmp/rewards-check/rewardsProviders.js');
t('normalize drops corrupt state, keeps valid ledger', () => {
  assert.strictEqual(R.normalizeRewardState(null).poolDollars, 0);
  assert.strictEqual(R.normalizeRewardState('junk').entries.length, 0);
  const s = R.normalizeRewardState({ poolDollars: -5, balances: { u1: 250.9, u2: 'x' },
    entries: [{ id: 'e1', userId: 'u1', deltaRp: 250, source: 'playtime', atIso: iso, ref: 'p1' },
              { userId: 'u1', deltaRp: 999, source: 'fake', atIso: iso, ref: 'bad' }],
    daily: { u1: { day: '2027-01-01', ads: 3, playtimeRp: 6 } } });
  assert.strictEqual(s.poolDollars, 0);
  assert.strictEqual(s.balances.u1, 250);
  assert.strictEqual(s.entries.length, 1);
  assert.strictEqual(s.daily.u1.ads, 3);
});
t('summary view-model: caps, coverage, claimed quests', () => {
  const s = R.newRewardState(0);
  let sum = R.rewardsSummary(s, 'u1', iso);
  assert.strictEqual(sum.balanceRp, 0); assert.strictEqual(sum.issuancePaused, false); // no liability
  R.fundPool(s, 'sponsor-quest-fee', 10);
  R.earnSponsorQuest(s, 'u1', 'q1', 500, iso);
  sum = R.rewardsSummary(s, 'u1', iso);
  assert.strictEqual(sum.balanceDollars, 0.5);
  assert.deepStrictEqual(sum.claimedQuestIds, ['q1']);
  assert.strictEqual(sum.adsRemainingToday, 20);
  assert.ok(sum.coverage >= 1.2 && !sum.issuancePaused);
});
t('offerwall credits 65% of net after cleared postback only, dedupe', () => {
  const s = R.newRewardState(0);
  assert.strictEqual(R.earnOfferwall(s, 'u1', 2, false, 'ow1', iso).ok, false);
  const r = R.earnOfferwall(s, 'u1', 2, true, 'ow1', iso);
  assert.strictEqual(r.rp, 1300); // $2 * 65% = $1.30
  assert.ok(Math.abs(s.poolDollars - 1.3) < 1e-9);
  assert.strictEqual(R.earnOfferwall(s, 'u1', 2, true, 'ow1', iso).ok, false);
  assert.ok(R.poolCoverage(s) >= 1);
});
t('scrub reversal debits by ref once', () => {
  const s = R.newRewardState(0);
  R.earnOfferwall(s, 'u1', 2, true, 'ow1', iso);
  const r = R.reverseCredit(s, 'ow1', 'scrub', iso);
  assert.strictEqual(r.rp, -1300); assert.strictEqual(s.balances.u1, 0);
  assert.strictEqual(R.reverseCredit(s, 'ow1', 'scrub', iso).ok, false);
  assert.strictEqual(R.reverseCredit(s, 'nope', 'scrub', iso).ok, false);
});
t('quest catalog: fixed RP disclosed, all awaiting sponsor', () => {
  assert.ok(R.SPONSOR_QUEST_CATALOG.length >= 4);
  assert.ok(R.SPONSOR_QUEST_CATALOG.every((q) => q.fixedRp > 0 && q.status === 'awaiting-sponsor'));
  const s = R.newRewardState(0);
  for (const q of R.SPONSOR_QUEST_CATALOG) assert.strictEqual(R.earnSponsorQuest(s, 'u1', q.id, q.fixedRp, iso).ok, false);
});
t('cashout pool must cover dollars plus fee', () => {
  const s = R.newRewardState(1); s.balances.u1 = 1000; // $1.00, fee $0.05
  assert.strictEqual(R.checkCashout(s, 'u1', 'cash-app', true, false, 0).ok, false);
  s.poolDollars = 1.05;
  assert.strictEqual(R.checkCashout(s, 'u1', 'cash-app', true, false, 0).ok, true);
});
t('guards: NaN playtime, non-positive quest', () => {
  const s = R.newRewardState(100);
  assert.strictEqual(R.earnPlaytime(s, 'u1', NaN, 'p', iso).ok, false);
  assert.strictEqual(R.earnSponsorQuest(s, 'u1', 'q', 0, iso).ok, false);
});
t('provider gates fail closed on empty config', () => {
  const gates = P.evaluateProviderGates(P.EMPTY_PROVIDER_CONFIG);
  assert.strictEqual(gates.length, P.REWARD_PROVIDER_CATALOG.length);
  assert.ok(gates.every((g) => !g.liveEnabled && !g.configured && g.missing.length >= 5));
  assert.strictEqual(P.anyProviderLive(P.EMPTY_PROVIDER_CONFIG, 'mediation'), false);
});
t('IDs alone never enable; full approvals do; secrets rejected', () => {
  const cfg = JSON.parse(JSON.stringify(P.EMPTY_PROVIDER_CONFIG));
  cfg.admobAppId = 'ca-app-pub-example'; cfg.admobRewardedUnitId = 'unit-1';
  let g = P.evaluateProviderGates(cfg).find((x) => x.id === 'admob-mediation');
  assert.strictEqual(g.configured, true); assert.strictEqual(g.liveEnabled, false);
  for (const k of Object.keys(cfg.approvals)) cfg.approvals[k] = true;
  g = P.evaluateProviderGates(cfg).find((x) => x.id === 'admob-mediation');
  assert.strictEqual(g.liveEnabled, true);
  cfg.admobAppId = 'sk-live-secret-value';
  g = P.evaluateProviderGates(cfg).find((x) => x.id === 'admob-mediation');
  assert.strictEqual(g.liveEnabled, false); assert.strictEqual(g.configured, false);
});
t('SSV payload structure only, never verified client-side', () => {
  const good = P.validateSsvPayload({ transactionId: 'tx1', userId: 'u1', revenueDollars: 0.02, timestampIso: iso, signature: 'sig' }, iso);
  assert.strictEqual(good.structureOk, true); assert.strictEqual(good.verified, false);
  const bad = P.validateSsvPayload({ revenueDollars: 50 }, iso);
  assert.strictEqual(bad.structureOk, false); assert.ok(bad.errors.length >= 3);
});
t('offerwall postback hold window and reversal event', () => {
  const c = P.validateOfferwallPostback({ transactionId: 'ow1', userId: 'u1', publisherNetDollars: 2.1, event: 'conversion' }, iso, 7);
  assert.strictEqual(c.structureOk, true); assert.strictEqual(c.event, 'completion');
  assert.strictEqual(c.holdUntilIso, '2027-01-08T20:00:00.000Z');
  const r = P.validateOfferwallPostback({ transactionId: 'ow1', userId: 'u1', event: 'scrub' }, iso);
  assert.strictEqual(r.event, 'reversal'); assert.strictEqual(r.structureOk, true);
});
console.log(`REWARDS TESTS FINAL ${n} PASS`);

// --- lane 1c: Hub client wire to server prototype, offline honest fallback ---
const C = require('/tmp/rewards-check/rewardsClient.js');
const ta = async (name, fn) => { await fn(); n++; console.log('PASS', name); };
const jsonRes = (status, body) => ({ ok: status >= 200 && status < 300, status, json: async () => body });

(async () => {
  await ta('client config: unset/invalid/http-remote/credentialed all local-only', async () => {
    for (const bad of [undefined, '', 'not a url', 'http://api.example.com', 'https://user:pass@api.example.com']) {
      const c = C.resolveRewardsClientConfig(bad);
      assert.strictEqual(c.configured, false, String(bad)); assert.strictEqual(c.baseUrl, null);
    }
    assert.strictEqual(C.resolveRewardsClientConfig('https://api.example.com/').baseUrl, 'https://api.example.com');
    assert.strictEqual(C.resolveRewardsClientConfig('http://127.0.0.1:8787').configured, true);
    // Not configured = zero requests, honest kind.
    let calls = 0;
    const client = C.createRewardsClient({ config: C.resolveRewardsClientConfig(''),
      fetchFn: async () => { calls++; return jsonRes(200, {}); } });
    const r = await client.pool();
    assert.strictEqual(r.ok, false); assert.strictEqual(r.kind, 'not-configured'); assert.strictEqual(calls, 0);
  });

  await ta('client parsers strict: malformed payloads never invent numbers', async () => {
    assert.strictEqual(C.parseRewardsPool({ poolDollars: '9', liabilityDollars: 0, coverage: null, issuancePaused: false, payoutEnabled: false }), null);
    assert.deepStrictEqual(C.parseRewardsPool({ poolDollars: 9, liabilityDollars: 0, coverage: null, issuancePaused: false, payoutEnabled: false }).coverage, null);
    assert.strictEqual(C.parseRewardsBalance({ userId: 'u', balanceRp: 1.5, balanceDollars: 0, pendingHolds: [] }), null);
    assert.strictEqual(C.parseAdSession({ nonce: 'x', placementId: 'revive', rp: 0, customData: 'u:x' }), null);
    const client = C.createRewardsClient({ config: C.resolveRewardsClientConfig('https://api.example.com'),
      fetchFn: async () => jsonRes(200, { poolDollars: 'lots' }) });
    const r = await client.pool();
    assert.strictEqual(r.ok, false); assert.strictEqual(r.kind, 'bad-response');
  });

  await ta('client auth: no token = unauthorized without request; token rides Bearer only', async () => {
    let seen = null; let calls = 0;
    const noTok = C.createRewardsClient({ config: C.resolveRewardsClientConfig('https://api.example.com'),
      fetchFn: async () => { calls++; return jsonRes(200, {}); } });
    const r1 = await noTok.balance();
    assert.strictEqual(r1.kind, 'unauthorized'); assert.strictEqual(calls, 0);
    const withTok = C.createRewardsClient({ config: C.resolveRewardsClientConfig('https://api.example.com'),
      getAuthToken: () => 'tok-123',
      fetchFn: async (url, init) => { seen = { url, init };
        return jsonRes(200, { userId: 'u1', balanceRp: 250, balanceDollars: 0.25, pendingHolds: [] }); } });
    const r2 = await withTok.balance();
    assert.strictEqual(r2.ok, true); assert.strictEqual(r2.data.balanceRp, 250);
    assert.strictEqual(seen.url, 'https://api.example.com/v1/me/balance');
    assert.strictEqual(seen.init.headers.authorization, 'Bearer tok-123');
  });

  await ta('client gated cashout surfaces server gate; POST never auto-retries', async () => {
    let calls = 0;
    const client = C.createRewardsClient({ config: C.resolveRewardsClientConfig('https://api.example.com'),
      getAuthToken: () => 'tok',
      fetchFn: async () => { calls++; return jsonRes(403, { error: 'payouts gated', gated: true }); } });
    const r = await client.requestCashout({ rail: 'gift-card', ageVerified18: true, taxInfoOnFile: false, yearToDateDollars: 0 });
    assert.strictEqual(r.ok, false); assert.strictEqual(r.kind, 'gated'); assert.strictEqual(r.gated, true);
    assert.strictEqual(calls, 1);
  });

  await ta('sync fallback: live -> stale keeps last server data; local never added', async () => {
    const cfg = C.resolveRewardsClientConfig('https://api.example.com');
    let down = false;
    const client = C.createRewardsClient({ config: cfg, getAuthToken: () => 'tok', nowMs: () => 1000,
      fetchFn: async (url) => {
        if (down) throw new Error('network down');
        if (url.endsWith('/health')) return jsonRes(200, { ok: true, service: 'e-play-rewards-prototype', payoutEnabled: false,
          providersConfigured: { tapjoy: false, adjoe: false, max: false, levelplay: false } });
        if (url.endsWith('/v1/pool')) return jsonRes(200, { poolDollars: 5, liabilityDollars: 0.25, coverage: 20, issuancePaused: false, payoutEnabled: false });
        return jsonRes(200, { userId: 'u1', balanceRp: 250, balanceDollars: 0.25, pendingHolds: [{ ref: 'tapjoy:1', rp: 100, holdUntilIso: '2027-01-08T00:00:00.000Z' }] });
      } });
    let sync = C.initialRewardsSync(cfg);
    sync = C.applyRewardsSnapshot(sync, await C.fetchRewardsSnapshot(client, true), 1000);
    assert.strictEqual(sync.mode, 'server-live');
    assert.strictEqual(C.displayBalance(999, sync).rp, 250); // server wins, never 1249
    down = true;
    sync = C.applyRewardsSnapshot(sync, await C.fetchRewardsSnapshot(client, true), 2000);
    assert.strictEqual(sync.mode, 'server-stale');
    assert.strictEqual(sync.balance.balanceRp, 250); assert.strictEqual(sync.lastSyncMs, 1000);
    assert.ok(C.rewardsSyncLabel(sync, 2000).includes('stale'));
    // Fresh offline with no prior server data: local prototype, labelled.
    const fresh = C.applyRewardsSnapshot(C.initialRewardsSync(cfg), await C.fetchRewardsSnapshot(client, true), 3000);
    assert.strictEqual(fresh.mode, 'server-offline');
    assert.strictEqual(C.displayBalance(999, fresh).source, 'local-prototype');
  });

  await ta('timeout is its own honest kind', async () => {
    const client = C.createRewardsClient({ config: C.resolveRewardsClientConfig('https://api.example.com'),
      timeoutMs: 10,
      fetchFn: (url, init) => new Promise((_, reject) => {
        init.signal.addEventListener('abort', () => { const e = new Error('aborted'); e.name = 'AbortError'; reject(e); });
      }) });
    const r = await client.pool();
    assert.strictEqual(r.ok, false); assert.strictEqual(r.kind, 'timeout');
  });

  await ta('end-to-end vs real server prototype: health/pool/balance/ad-session/cashout-gated, then offline', async () => {
    const path = require('path'); const { pathToFileURL } = require('url');
    const serverPath = path.join(__dirname, '..', '..', 'e-play-rewards-server', 'src', 'server.mjs');
    const { createRewardsServer } = await import(pathToFileURL(serverPath).href);
    const srv = createRewardsServer({ adminToken: 'admin-test', userTokens: { 'tok-u1': 'u1' } });
    await new Promise((res) => srv.listen(0, '127.0.0.1', res));
    const base = `http://127.0.0.1:${srv.address().port}`;
    try {
      // Seed server truth through its admin route (test-only, never client).
      const fund = await fetch(`${base}/v1/admin/pool/fund`, { method: 'POST',
        headers: { authorization: 'Bearer admin-test', 'content-type': 'application/json' },
        body: JSON.stringify({ kind: 'sponsor-tier', dollars: 100, ref: 'lane1c-test-fund' }) });
      assert.strictEqual(fund.status, 200);
      await fetch(`${base}/v1/admin/users`, { method: 'POST',
        headers: { authorization: 'Bearer admin-test', 'content-type': 'application/json' },
        body: JSON.stringify({ userId: 'u1' }) });
      const quest = await fetch(`${base}/v1/admin/quest-completions`, { method: 'POST',
        headers: { authorization: 'Bearer admin-test', 'content-type': 'application/json' },
        body: JSON.stringify({ userId: 'u1', questId: 'lane1c-q', fixedRp: 500 }) });
      assert.strictEqual(quest.status, 200);

      const client = C.createRewardsClient({ config: C.resolveRewardsClientConfig(base),
        getAuthToken: () => 'tok-u1' });
      const snap = await C.fetchRewardsSnapshot(client, true);
      assert.strictEqual(snap.health.ok, true); assert.strictEqual(snap.health.data.payoutEnabled, false);
      assert.strictEqual(snap.pool.ok, true); assert.strictEqual(snap.pool.data.poolDollars, 50);
      assert.strictEqual(snap.balance.ok, true); assert.strictEqual(snap.balance.data.balanceRp, 500);
      const session = await client.createAdSession('daily-bonus');
      assert.strictEqual(session.ok, true); assert.strictEqual(session.data.rp, 10);
      assert.ok(session.data.customData.startsWith('u1:'));
      const badPlacement = await client.createAdSession('nope');
      assert.strictEqual(badPlacement.ok, false); assert.strictEqual(badPlacement.status, 400);
      const cashout = await client.requestCashout({ rail: 'gift-card', ageVerified18: true, taxInfoOnFile: false, yearToDateDollars: 0 });
      assert.strictEqual(cashout.ok, false); assert.strictEqual(cashout.kind, 'gated');
      const after = await client.balance();
      assert.strictEqual(after.data.balanceRp, 500); // gated cashout debited nothing
    } finally {
      await new Promise((res) => srv.close(res));
    }
    // Server gone: offline fallback, no invented balance.
    const client = C.createRewardsClient({ config: C.resolveRewardsClientConfig(base),
      getAuthToken: () => 'tok-u1', timeoutMs: 2000 });
    const r = await client.pool();
    assert.strictEqual(r.ok, false); assert.strictEqual(r.kind, 'offline');
  });

  console.log(`REWARDS TESTS LANE1C TOTAL ${n} PASS`);
})().catch((e) => { console.error(e); process.exit(1); });

// --- lane 1e: Hub auth token seam, refresh rotation, weak verdict plain states ---
const A = require('/tmp/rewards-check/rewardsAuth.js');
let m = 0; const tb = async (name, fn) => { await fn(); m++; console.log('PASS', name); };
const sessionBody = (n) => ({ ok: true, userId: 'u1', accessToken: `access-token-${n}-xxxx`,
  refreshToken: `refresh-token-${n}-xxxx`, accessExpiresInSec: 900 });

(async () => {
  await tb('auth: unavailable store gates sign-in before any request, plain label', async () => {
    let calls = 0;
    const auth = A.createRewardsAuthManager({ config: C.resolveRewardsClientConfig('https://api.example.com'),
      store: A.unavailableTokenStore(), fetchFn: async () => { calls++; return jsonRes(200, sessionBody(1)); } });
    const st = await auth.init();
    assert.strictEqual(st.mode, 'storage-unavailable'); assert.strictEqual(st.persistent, false);
    assert.ok(A.rewardsAuthPlainLabel(st).includes('never sit in plain files'));
    for (const r of [await auth.signInWithGoogle('id-token'), await auth.requestMagicLink('a@b.co'),
                     await auth.redeemMagicLink('tok')]) {
      assert.strictEqual(r.ok, false); assert.strictEqual(r.kind, 'gated'); assert.strictEqual(r.gated, true);
    }
    assert.strictEqual(calls, 0);
    assert.strictEqual(await auth.getAccessToken(), null);
  });

  await tb('auth: session parse/normalize strict, UI state never carries tokens', async () => {
    assert.strictEqual(A.parseRewardsSession({ ok: true, userId: 'u1', accessToken: 'x', refreshToken: 'refresh-token-1', accessExpiresInSec: 900 }, 0), null);
    assert.strictEqual(A.parseRewardsSession({ ...sessionBody(1), accessExpiresInSec: 99999 }, 0), null);
    assert.strictEqual(A.normalizeRewardsSession({ userId: 'u1', accessToken: 'access token with spaces', refreshToken: 'refresh-token-1', accessExpiresAtMs: 1 }), null);
    const s = A.parseRewardsSession(sessionBody(1), 1000);
    assert.strictEqual(s.accessExpiresAtMs, 1000 + 900_000);
    const store = A.memoryTokenStore();
    const auth = A.createRewardsAuthManager({ config: C.resolveRewardsClientConfig('https://api.example.com'),
      store, nowMs: () => 1000, fetchFn: async () => jsonRes(200, sessionBody(1)) });
    const r = await auth.signInWithGoogle('google-id-token');
    assert.strictEqual(r.ok, true); assert.strictEqual(r.data.mode, 'signed-in');
    assert.strictEqual(r.data.persistent, false); // memory store says so
    assert.ok(A.rewardsAuthPlainLabel(r.data).includes('session only'));
    assert.ok(!JSON.stringify(r.data).includes('access-token'));
    assert.ok(!JSON.stringify(auth.getState()).includes('refresh-token'));
    assert.strictEqual(await auth.getAccessToken(), 'access-token-1-xxxx');
  });

  await tb('auth: proactive refresh inside skew, single-flight, rotated pair saved', async () => {
    let now = 0; let refreshCalls = 0;
    const store = A.memoryTokenStore();
    const auth = A.createRewardsAuthManager({ config: C.resolveRewardsClientConfig('https://api.example.com'),
      store, nowMs: () => now,
      fetchFn: async (url, init) => {
        if (url.endsWith('/v1/auth/google')) return jsonRes(200, sessionBody(1));
        if (url.endsWith('/v1/auth/refresh')) {
          refreshCalls++;
          assert.strictEqual(JSON.parse(init.body).refreshToken, 'refresh-token-1-xxxx');
          await new Promise((res) => setTimeout(res, 20));
          return jsonRes(200, sessionBody(2));
        }
        return jsonRes(404, { error: 'nope' });
      } });
    await auth.signInWithGoogle('id');
    now = 900_000 - 30_000; // inside the 60s skew window
    const toks = await Promise.all([auth.getAccessToken(), auth.getAccessToken(), auth.handleUnauthorized()]);
    assert.deepStrictEqual(toks, ['access-token-2-xxxx', 'access-token-2-xxxx', 'access-token-2-xxxx']);
    assert.strictEqual(refreshCalls, 1); // one rotation, never a reuse trip
    assert.strictEqual((await store.load()).refreshToken, 'refresh-token-2-xxxx');
    assert.strictEqual(auth.getState().mode, 'signed-in');
  });

  await tb('auth: refresh 401 clears, offline and 503 keep, malformed clears', async () => {
    const mk = async (refreshRes) => {
      let now = 0;
      const store = A.memoryTokenStore();
      const auth = A.createRewardsAuthManager({ config: C.resolveRewardsClientConfig('https://api.example.com'),
        store, nowMs: () => now,
        fetchFn: async (url) => url.endsWith('/google') ? jsonRes(200, sessionBody(1)) : refreshRes() });
      await auth.signInWithGoogle('id');
      now = 901_000;
      return { auth, store };
    };
    let x = await mk(() => jsonRes(401, { error: 'refresh token reuse detected; session family revoked' }));
    assert.strictEqual(await x.auth.getAccessToken(), null);
    assert.strictEqual(x.auth.getState().mode, 'signed-out');
    assert.ok(x.auth.getState().error.includes('server RP is untouched'));
    assert.strictEqual(await x.store.load(), null);

    x = await mk(() => { throw new Error('tunnel down'); });
    assert.strictEqual(await x.auth.getAccessToken(), null);
    assert.strictEqual(x.auth.getState().mode, 'offline');
    assert.ok((await x.store.load()).refreshToken); // kept, not signed out by a drop

    x = await mk(() => jsonRes(503, { error: 'auth not configured' }));
    assert.strictEqual(await x.auth.getAccessToken(), null);
    assert.strictEqual(x.auth.getState().mode, 'auth-gated');
    assert.ok((await x.store.load()).refreshToken);

    x = await mk(() => jsonRes(200, { ok: true, userId: 'u1' })); // rotated but unreadable
    assert.strictEqual(await x.auth.getAccessToken(), null);
    assert.strictEqual(x.auth.getState().mode, 'signed-out');
    assert.strictEqual(await x.store.load(), null);
  });

  await tb('client: GET 401 refreshes once and retries once; POST 401 never replays', async () => {
    let balanceCalls = 0; let refreshes = 0;
    const client = C.createRewardsClient({ config: C.resolveRewardsClientConfig('https://api.example.com'),
      getAuthToken: () => 'stale-token',
      onUnauthorized: async () => { refreshes++; return 'fresh-token'; },
      fetchFn: async (url, init) => {
        if (url.endsWith('/v1/me/balance')) {
          balanceCalls++;
          return init.headers.authorization === 'Bearer fresh-token'
            ? jsonRes(200, { userId: 'u1', balanceRp: 700, balanceDollars: 0.7, pendingHolds: [] })
            : jsonRes(401, { error: 'unauthorized' });
        }
        return jsonRes(401, { error: 'unauthorized' });
      } });
    const bal = await client.balance();
    assert.strictEqual(bal.ok, true); assert.strictEqual(bal.data.balanceRp, 700);
    assert.strictEqual(balanceCalls, 2); assert.strictEqual(refreshes, 1);
    const cash = await client.requestCashout({ rail: 'gift-card', ageVerified18: true, taxInfoOnFile: false, yearToDateDollars: 0 });
    assert.strictEqual(cash.ok, false); assert.strictEqual(cash.kind, 'unauthorized');
    assert.strictEqual(refreshes, 1); // write not replayed, no second rotation
  });

  await tb('integrity plain states: weak earn holds, weak cashout holds, fail stops, skipped labelled', async () => {
    const weakEarn = C.integrityPlainCopy('weak', 'earn');
    assert.ok(weakEarn.headline.includes('weak')); assert.ok(weakEarn.body.includes('still earn'));
    assert.ok(weakEarn.body.includes('hold for review'));
    const weakCash = C.integrityPlainCopy('weak', 'cashout');
    assert.ok(weakCash.headline.includes('held for review'));
    assert.ok(weakCash.body.includes('nothing was debited'));
    assert.ok(C.integrityPlainCopy('fail', 'earn').body.includes('Nothing credited'));
    assert.ok(C.integrityPlainCopy('skipped', 'earn').headline.includes('not switched on yet'));
    assert.ok(C.integrityPlainCopy(null, 'earn').headline.includes('unknown'));
    // Parsers: weak rides the session, bogus verdict fails closed.
    assert.strictEqual(C.parseAdSession({ nonce: 'n', placementId: 'revive', rp: 5, customData: 'u:n', integrity: 'weak' }).integrity, 'weak');
    assert.strictEqual(C.parseAdSession({ nonce: 'n', placementId: 'revive', rp: 5, customData: 'u:n', integrity: 'probably-fine' }), null);
    assert.strictEqual(C.parseAdSession({ nonce: 'n', placementId: 'revive', rp: 5, customData: 'u:n' }).integrity, null);
    const health = C.parseRewardsHealth({ ok: true, service: 's', payoutEnabled: false,
      providersConfigured: { tapjoy: false, adjoe: false, max: false, levelplay: false },
      authConfigured: true, googleConfigured: false, magicLinkConfigured: true,
      integrityConfigured: true, integrityRequired: false });
    assert.strictEqual(health.googleConfigured, false); assert.strictEqual(health.magicLinkConfigured, true);
    const oldHealth = C.parseRewardsHealth({ ok: true, service: 's', payoutEnabled: false,
      providersConfigured: { tapjoy: false, adjoe: false, max: false, levelplay: false } });
    assert.strictEqual(oldHealth.authConfigured, null); // absent = unknown, never on
  });

  await tb('integrity token seam: field sent only when native seam answers', async () => {
    const bodies = [];
    const mk = (seam) => C.createRewardsClient({ config: C.resolveRewardsClientConfig('https://api.example.com'),
      getAuthToken: () => 'tok', getIntegrityToken: seam,
      fetchFn: async (url, init) => { bodies.push(JSON.parse(init.body));
        return url.endsWith('/ad-sessions')
          ? jsonRes(201, { nonce: 'n', placementId: 'revive', rp: 5, customData: 'u:n', integrity: 'weak' })
          : jsonRes(403, { error: 'integrity verdict weak; cashout held for review', integrity: 'weak', reasons: ['device integrity not met'] }); } });
    const noSeam = mk(undefined);
    await noSeam.createAdSession('revive');
    assert.ok(!('integrityToken' in bodies[0]));
    const seam = mk(async (action, placementOrRail) => ({ token: `tok-${action}-${placementOrRail}`, clientTimestampMs: 123456 }));
    const sess = await seam.createAdSession('revive');
    assert.strictEqual(sess.data.integrity, 'weak');
    assert.strictEqual(bodies[1].integrityToken, 'tok-earn-revive');
    const cash = await seam.requestCashout({ rail: 'gift-card', ageVerified18: true, taxInfoOnFile: false, yearToDateDollars: 0 });
    assert.strictEqual(bodies[2].integrityToken, 'tok-cashout-gift-card');
    assert.strictEqual(cash.integrity, 'weak'); assert.deepStrictEqual(cash.reasons, ['device integrity not met']);
  });

  await tb('end-to-end lane1e: magic link + google seams, rotation, reuse revokes, weak verdicts plain', async () => {
    const path = require('path'); const { pathToFileURL } = require('url');
    const srvDir = path.join(__dirname, '..', '..', 'e-play-rewards-server', 'src');
    const { createRewardsServer } = await import(pathToFileURL(path.join(srvDir, 'server.mjs')).href);
    const { AuthService } = await import(pathToFileURL(path.join(srvDir, 'auth.mjs')).href);
    const { createIntegrityChecker, requestHashFor } = await import(pathToFileURL(path.join(srvDir, 'integrity.mjs')).href);
    const { RewardsLedger } = await import(pathToFileURL(path.join(srvDir, 'ledger.mjs')).href);
    const ledger = new RewardsLedger();
    let mailed = null;
    const authSvc = new AuthService({ jwtSecret: 'lane1e-test-secret',
      verifyGoogleIdToken: async (t) => (t === 'good-google-id' ? { sub: 'google-sub-1' } : null),
      sendMagicLink: async (msg) => { mailed = msg; },
      onAccountCreated: (userId) => ledger.registerUser(userId) });
    // Fake decoder: every verdict weak (unrecognized app, no device verdict).
    const integrity = createIntegrityChecker({ required: true,
      decodeToken: async (token) => {
        const d = JSON.parse(token);
        return { requestDetails: { requestPackageName: 'com.thenetwork.hub',
            requestHash: requestHashFor(d), timestampMillis: d.timestampMs },
          appIntegrity: { packageName: 'com.thenetwork.hub', appRecognitionVerdict: 'UNRECOGNIZED_VERSION' },
          deviceIntegrity: { deviceRecognitionVerdict: [] },
          accountDetails: { appLicensingVerdict: 'UNLICENSED' } };
      } });
    const srv = createRewardsServer({ ledger, adminToken: 'admin-test', auth: authSvc, integrity });
    await new Promise((res) => srv.listen(0, '127.0.0.1', res));
    const base = `http://127.0.0.1:${srv.address().port}`;
    const cfg = C.resolveRewardsClientConfig(base);
    try {
      let now = Date.now();
      const store = A.memoryTokenStore();
      const auth = A.createRewardsAuthManager({ config: cfg, store, nowMs: () => now });
      const req = await auth.requestMagicLink('Player@Example.com');
      assert.strictEqual(req.ok, true); assert.ok(mailed && mailed.token);
      assert.ok(!JSON.stringify(req.data).includes(mailed.token)); // token rides mail only
      const redeem = await auth.redeemMagicLink(mailed.token);
      assert.strictEqual(redeem.ok, true); assert.strictEqual(redeem.data.mode, 'signed-in');
      const userId = redeem.data.userId;
      const oldRefresh = (await store.load()).refreshToken;

      // Seed server truth: pool + 500 RP quest credit via admin (test only).
      const admin = { authorization: 'Bearer admin-test', 'content-type': 'application/json' };
      await fetch(`${base}/v1/admin/pool/fund`, { method: 'POST', headers: admin,
        body: JSON.stringify({ kind: 'sponsor-tier', dollars: 100, ref: 'lane1e-fund' }) });
      await fetch(`${base}/v1/admin/quest-completions`, { method: 'POST', headers: admin,
        body: JSON.stringify({ userId, questId: 'lane1e-q', fixedRp: 500 }) });

      let integritySeq = 0;
      const client = C.createRewardsClient({ config: cfg,
        getAuthToken: () => auth.getAccessToken(),
        onUnauthorized: () => auth.handleUnauthorized(),
        getIntegrityToken: async (action, placementOrRail) => {
          const timestampMs = Date.now();
          return { clientTimestampMs: timestampMs,
            token: JSON.stringify({ action: action === 'earn' ? 'ad-session' : 'cashout',
              userId, placementOrRail, timestampMs, seq: integritySeq++ }) };
        } });
      const health = await client.health();
      assert.strictEqual(health.data.authConfigured, true);
      assert.strictEqual(health.data.googleConfigured, true);
      assert.strictEqual(health.data.integrityRequired, true);
      let bal = await client.balance();
      assert.strictEqual(bal.ok, true); assert.strictEqual(bal.data.balanceRp, 500);

      // Weak verdict: earn proceeds flagged, cashout held, RP untouched.
      const sess = await client.createAdSession('daily-bonus');
      assert.strictEqual(sess.ok, true); assert.strictEqual(sess.data.integrity, 'weak');
      assert.ok(C.integrityPlainCopy(sess.data.integrity, 'earn').body.includes('hold for review'));
      const cash = await client.requestCashout({ rail: 'gift-card', ageVerified18: true, taxInfoOnFile: false, yearToDateDollars: 0 });
      assert.strictEqual(cash.ok, false); assert.strictEqual(cash.integrity, 'weak');
      assert.ok(C.integrityPlainCopy(cash.integrity, 'cashout').body.includes('nothing was debited'));
      bal = await client.balance();
      assert.strictEqual(bal.data.balanceRp, 500);

      // Access expiry: proactive rotation, balance rides the fresh token.
      now += 16 * 60_000;
      bal = await client.balance();
      assert.strictEqual(bal.ok, true); assert.strictEqual(bal.data.balanceRp, 500);
      const rotatedRefresh = (await store.load()).refreshToken;
      assert.notStrictEqual(rotatedRefresh, oldRefresh);

      // Reuse of the replaced token revokes the family server-side;
      // next rotation 401s and the client signs out plain.
      const reuse = await fetch(`${base}/v1/auth/refresh`, { method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ refreshToken: oldRefresh }) });
      assert.strictEqual(reuse.status, 401);
      now += 16 * 60_000;
      assert.strictEqual(await auth.getAccessToken(), null);
      assert.strictEqual(auth.getState().mode, 'signed-out');
      bal = await client.balance();
      assert.strictEqual(bal.ok, false); assert.strictEqual(bal.kind, 'unauthorized');

      // Google seam: separate manager, verifier is the gate.
      const gAuth = A.createRewardsAuthManager({ config: cfg, store: A.memoryTokenStore() });
      assert.strictEqual((await gAuth.signInWithGoogle('forged')).ok, false);
      const g = await gAuth.signInWithGoogle('good-google-id');
      assert.strictEqual(g.ok, true); assert.strictEqual(g.data.mode, 'signed-in');
      const out = await gAuth.logout();
      assert.strictEqual(out.mode, 'signed-out');
      assert.strictEqual(await gAuth.getAccessToken(), null);
    } finally {
      await new Promise((res) => srv.close(res));
    }
  });

  console.log(`REWARDS TESTS LANE1E ${m} PASS`);
})().catch((e) => { console.error(e); process.exit(1); });

// --- lane 1g: install id deviceId binding, session generation guard,
//     grace plain copy, lost-response retry discipline ---
let g = 0; const tg = async (name, fn) => { await fn(); g++; console.log('PASS', name); };
const sessionBodyGen = (n, generation) => ({ ok: true, userId: 'u1',
  accessToken: `access-token-${n}-xxxx`, refreshToken: `refresh-token-${n}-xxxx`,
  accessExpiresInSec: 900, generation });
const fixedRandom = (seed) => (n) => Uint8Array.from({ length: n }, (_, i) => (seed + i) % 256);

(async () => {
  await tg('install id: mint shape, stable reuse, corrupt replaced, no crypto no id', async () => {
    const id = A.generateRewardsInstallId(fixedRandom(7));
    assert.ok(A.isRewardsInstallId(id));
    assert.strictEqual(A.generateRewardsInstallId(null), null); // never Math.random
    assert.strictEqual(A.generateRewardsInstallId(() => new Uint8Array(4)), null);
    assert.strictEqual(A.isRewardsInstallId('inst_xyz'), false);
    assert.strictEqual(A.isRewardsInstallId(id.toUpperCase()), false);

    const store = A.memoryInstallIdStore();
    const first = await A.ensureRewardsInstallId(store, fixedRandom(7));
    assert.strictEqual(first, id);
    // Second resolve reuses the stored id even with different randomness.
    assert.strictEqual(await A.ensureRewardsInstallId(store, fixedRandom(99)), id);
    // Corrupt stored value is replaced, never sent.
    const corrupt = A.memoryInstallIdStore('device-123');
    const replaced = await A.ensureRewardsInstallId(corrupt, fixedRandom(7));
    assert.strictEqual(replaced, id);
    // Unavailable store (what the Hub ships) mints and sends nothing.
    assert.strictEqual(await A.ensureRewardsInstallId(A.unavailableInstallIdStore(), fixedRandom(7)), null);
    // Save failure: unsavable id is never returned for binding.
    const unsavable = { kind: 'secure', load: async () => null,
      save: async () => { throw new Error('keystore locked'); } };
    assert.strictEqual(await A.ensureRewardsInstallId(unsavable, fixedRandom(7)), null);
  });

  await tg('deviceId rides google, magic redeem, and refresh; absent when unbound', async () => {
    const bodies = [];
    const installIdStore = A.memoryInstallIdStore();
    const auth = A.createRewardsAuthManager({ config: C.resolveRewardsClientConfig('https://api.example.com'),
      store: A.memoryTokenStore(), installIdStore, randomBytes: fixedRandom(7), nowMs: () => 0,
      fetchFn: async (url, init) => { bodies.push([url, JSON.parse(init.body)]);
        if (url.endsWith('/google')) return jsonRes(200, sessionBodyGen(1, 1));
        if (url.endsWith('/refresh')) return jsonRes(200, sessionBodyGen(2, 2));
        return jsonRes(404, { error: 'nope' }); } });
    const r = await auth.signInWithGoogle('id-token');
    assert.strictEqual(r.ok, true);
    assert.strictEqual(r.data.deviceBound, true);
    assert.strictEqual(r.data.generation, 1);
    assert.ok(!JSON.stringify(r.data).includes('inst_')); // id never in UI state
    const expectedId = A.generateRewardsInstallId(fixedRandom(7));
    assert.strictEqual(bodies[0][1].deviceId, expectedId);

    // Force rotation: access token inside skew via a fresh manager clock is
    // covered elsewhere; here handleUnauthorized rotates directly.
    assert.strictEqual(await auth.handleUnauthorized(), 'access-token-2-xxxx');
    assert.strictEqual(bodies[1][1].deviceId, expectedId); // same install, stable
    assert.strictEqual(auth.getState().generation, 2);

    // Magic redeem binds the same way; unbound manager sends no field.
    const bodies2 = [];
    const magic = A.createRewardsAuthManager({ config: C.resolveRewardsClientConfig('https://api.example.com'),
      store: A.memoryTokenStore(), installIdStore: A.memoryInstallIdStore(),
      randomBytes: fixedRandom(7), nowMs: () => 0,
      fetchFn: async (url, init) => { bodies2.push(JSON.parse(init.body));
        return jsonRes(200, sessionBodyGen(1, 1)); } });
    await magic.redeemMagicLink('link-token');
    assert.strictEqual(bodies2[0].deviceId, expectedId);

    const bodies3 = [];
    const unbound = A.createRewardsAuthManager({ config: C.resolveRewardsClientConfig('https://api.example.com'),
      store: A.memoryTokenStore(), nowMs: () => 0,
      fetchFn: async (url, init) => { bodies3.push(JSON.parse(init.body));
        return jsonRes(200, sessionBodyGen(1, 1)); } });
    const r3 = await unbound.signInWithGoogle('id-token');
    assert.strictEqual(r3.data.deviceBound, false);
    assert.ok(!('deviceId' in bodies3[0])); // omitted, never fabricated
  });

  await tg('generation: strict parse, stale refresh never overwrites newer session', async () => {
    assert.strictEqual(A.parseRewardsSession(sessionBodyGen(1, 3), 0).generation, 3);
    assert.strictEqual(A.parseRewardsSession(sessionBody(1), 0).generation, null); // older server
    assert.strictEqual(A.parseRewardsSession(sessionBodyGen(1, 0), 0), null);
    assert.strictEqual(A.parseRewardsSession(sessionBodyGen(1, 1.5), 0), null);
    assert.strictEqual(A.parseRewardsSession(sessionBodyGen(1, '2'), 0), null);
    assert.strictEqual(A.normalizeRewardsSession({ userId: 'u1', accessToken: 'access-token-1',
      refreshToken: 'refresh-token-1', accessExpiresAtMs: 1, generation: -2 }), null);

    const store = A.memoryTokenStore();
    let refreshBody = sessionBodyGen(2, 2);
    const auth = A.createRewardsAuthManager({ config: C.resolveRewardsClientConfig('https://api.example.com'),
      store, nowMs: () => 0,
      fetchFn: async (url) => url.endsWith('/google')
        ? jsonRes(200, sessionBodyGen(1, 5)) : jsonRes(200, refreshBody) });
    await auth.signInWithGoogle('id');
    assert.strictEqual(auth.getState().generation, 5);
    // Stale race loser: generation 3 must not replace generation 5.
    refreshBody = sessionBodyGen(3, 3);
    assert.strictEqual(await auth.handleUnauthorized(), 'access-token-1-xxxx');
    assert.strictEqual((await store.load()).refreshToken, 'refresh-token-1-xxxx');
    assert.strictEqual(auth.getState().generation, 5);
    // Equal generation, different pair: also kept as-is.
    refreshBody = sessionBodyGen(9, 5);
    assert.strictEqual(await auth.handleUnauthorized(), 'access-token-1-xxxx');
    assert.strictEqual((await store.load()).refreshToken, 'refresh-token-1-xxxx');
    // Newer generation adopts; generation-less response keeps the floor.
    refreshBody = sessionBodyGen(6, 6);
    assert.strictEqual(await auth.handleUnauthorized(), 'access-token-6-xxxx');
    assert.strictEqual(auth.getState().generation, 6);
    refreshBody = sessionBody(7);
    assert.strictEqual(await auth.handleUnauthorized(), 'access-token-7-xxxx');
    assert.strictEqual(auth.getState().generation, 6);
    // Fresh sign-in is a new family: generation resets and adopts.
    const again = await auth.signInWithGoogle('id');
    assert.strictEqual(again.data.generation, 5);
  });

  await tg('grace health parse strict, plain copy off/unknown/on', async () => {
    const base = { ok: true, service: 's', payoutEnabled: false,
      providersConfigured: { tapjoy: false, adjoe: false, max: false, levelplay: false } };
    assert.strictEqual(C.parseRewardsHealth(base).refreshGraceMs, null); // older server
    assert.strictEqual(C.parseRewardsHealth({ ...base, refreshGraceMs: 0 }).refreshGraceMs, 0);
    assert.strictEqual(C.parseRewardsHealth({ ...base, refreshGraceMs: 60000 }).refreshGraceMs, 60000);
    assert.strictEqual(C.parseRewardsHealth({ ...base, refreshGraceMs: 999999 }), null); // past hard cap
    assert.strictEqual(C.parseRewardsHealth({ ...base, refreshGraceMs: -1 }), null);
    assert.strictEqual(C.parseRewardsHealth({ ...base, refreshGraceMs: '60' }), null);
    assert.ok(A.refreshGracePlainCopy(0).includes('grace is off'));
    assert.ok(A.refreshGracePlainCopy(null).includes('unknown'));
    assert.ok(A.refreshGracePlainCopy(60000).includes('60 seconds'));
  });

  await tg('lost refresh response: unknown flag, retry only on next ask, no auto loop', async () => {
    let now = 0; let refreshCalls = 0;
    const auth = A.createRewardsAuthManager({ config: C.resolveRewardsClientConfig('https://api.example.com'),
      store: A.memoryTokenStore(), installIdStore: A.memoryInstallIdStore(),
      randomBytes: fixedRandom(7), nowMs: () => now,
      fetchFn: async (url) => {
        if (url.endsWith('/google')) return jsonRes(200, sessionBodyGen(1, 1));
        refreshCalls++;
        if (refreshCalls === 1) throw new Error('tunnel down'); // no response arrived
        return jsonRes(200, sessionBodyGen(2, 3)); // grace redemption shape: gen jumps
      } });
    await auth.signInWithGoogle('id');
    now = 901_000;
    assert.strictEqual(await auth.getAccessToken(), null);
    assert.strictEqual(auth.getState().refreshOutcomeUnknown, true);
    assert.strictEqual(auth.getState().mode, 'offline');
    assert.strictEqual(refreshCalls, 1); // no automatic retry loop
    assert.strictEqual(await auth.getAccessToken(), 'access-token-2-xxxx'); // explicit next ask retries
    assert.strictEqual(auth.getState().refreshOutcomeUnknown, false);
    assert.strictEqual(auth.getState().generation, 3);
  });

  await tg('end-to-end lane1g: bound install, lost response, grace redeem, default off', async () => {
    const path = require('path'); const { pathToFileURL } = require('url');
    const srvDir = path.join(__dirname, '..', '..', 'e-play-rewards-server', 'src');
    const { createRewardsServer } = await import(pathToFileURL(path.join(srvDir, 'server.mjs')).href);
    const { AuthService } = await import(pathToFileURL(path.join(srvDir, 'auth.mjs')).href);
    const { RewardsLedger } = await import(pathToFileURL(path.join(srvDir, 'ledger.mjs')).href);
    const ledger = new RewardsLedger();
    // Grace ON here only to prove the client path; production default is
    // off and the flip is Aerick's call (asserted in server tests).
    const authSvc = new AuthService({ jwtSecret: 'lane1g-test-secret', refreshGraceMs: 60_000,
      verifyGoogleIdToken: async (t) => (t === 'good' ? { sub: 'sub-1g' } : null),
      onAccountCreated: (userId) => ledger.registerUser(userId) });
    const srv = createRewardsServer({ ledger, auth: authSvc });
    await new Promise((res) => srv.listen(0, '127.0.0.1', res));
    const base = `http://127.0.0.1:${srv.address().port}`;
    try {
      const health = await (await fetch(`${base}/health`)).json();
      assert.strictEqual(health.refreshGraceMs, 60_000);
      let now = Date.now();
      let dropNextRefresh = true;
      const store = A.memoryTokenStore();
      const auth = A.createRewardsAuthManager({
        config: C.resolveRewardsClientConfig(base), store,
        installIdStore: A.memoryInstallIdStore(), randomBytes: fixedRandom(7),
        nowMs: () => now,
        fetchFn: async (url, init) => {
          const res = await fetch(url, init);
          if (url.endsWith('/v1/auth/refresh') && dropNextRefresh) {
            dropNextRefresh = false;
            await res.text(); // server rotated; response dies on the way home
            throw new Error('response lost');
          }
          return res;
        } });
      const signIn = await auth.signInWithGoogle('good');
      assert.strictEqual(signIn.ok, true);
      assert.strictEqual(signIn.data.deviceBound, true);
      assert.strictEqual(signIn.data.generation, 1);
      now += 16 * 60_000; // access expired; rotation response will be lost
      assert.strictEqual(await auth.getAccessToken(), null);
      assert.strictEqual(auth.getState().refreshOutcomeUnknown, true);
      // Retry with old token + same install id: grace redeems exactly once.
      const token = await auth.getAccessToken();
      assert.ok(token);
      assert.strictEqual(auth.getState().mode, 'signed-in');
      assert.strictEqual(auth.getState().generation, 3); // 1 -> lost 2 -> grace 3
      assert.strictEqual(auth.getState().refreshOutcomeUnknown, false);
      // Audit trail carries no install id and no token.
      const audit = JSON.stringify(authSvc.events);
      assert.ok(!audit.includes('inst_'));
      assert.ok(authSvc.events.some((e) => e.kind === 'refresh-grace-redeemed'));
    } finally {
      await new Promise((res) => srv.close(res));
    }
  });

  console.log(`REWARDS TESTS LANE1G ${g} PASS`);
})().catch((e) => { console.error(e); process.exit(1); });

// --- Apps lane B Jan 1 2027: gated provider implementations wired to UI ---
let b = 0; const tbd = async (name, fn) => { await fn(); b++; console.log('PASS', name); };
(async () => {
  await tbd('gated providers: empty config refuses ad, wall, payout; no fake completion', async () => {
    const g = P.createGatedRewardsProviders(P.EMPTY_PROVIDER_CONFIG);
    assert.strictEqual(g.mediation.isConfigured(), false);
    assert.strictEqual(g.offerwall.isConfigured(), false);
    assert.strictEqual(g.payout.isConfigured(), false);
    const load = await g.mediation.loadRewarded('daily-bonus');
    assert.strictEqual(load.ready, false); assert.ok(load.error.includes('provider account approval'));
    const show = await g.mediation.showRewarded('daily-bonus', 'u1');
    assert.strictEqual(show.shown, false); assert.strictEqual(show.clientCompleted, false);
    assert.strictEqual(show.placementId, 'daily-bonus');
    const wall = await g.offerwall.openWall('u1');
    assert.strictEqual(wall.opened, false); assert.ok(wall.error.includes('SSV/postback server'));
    const pay = await g.payout.requestPayout({ userId: 'u1', rail: 'gift-card', dollars: 0.5, feeDollars: 0, payoutIdentityRef: 'none' });
    assert.strictEqual(pay.accepted, false); assert.ok(pay.error.includes('payout production approval'));
    assert.strictEqual(g.gates.length, P.REWARD_PROVIDER_CATALOG.length);
  });
  await tbd('gated providers: IDs + all approvals still refuse, SDK not bundled', async () => {
    const cfg = JSON.parse(JSON.stringify(P.EMPTY_PROVIDER_CONFIG));
    cfg.admobAppId = 'ca-app-pub-example'; cfg.admobRewardedUnitId = 'unit-1';
    cfg.tapjoyAppId = 'tapjoy-example'; cfg.tremendousCampaignId = 'camp-example';
    for (const k of Object.keys(cfg.approvals)) cfg.approvals[k] = true;
    const g = P.createGatedRewardsProviders(cfg);
    assert.strictEqual(g.mediation.isConfigured(), true);
    const show = await g.mediation.showRewarded('revive', 'u1');
    assert.strictEqual(show.shown, false); assert.strictEqual(show.clientCompleted, false);
    assert.ok(show.error.includes('no mediation SDK is bundled'));
    assert.strictEqual((await g.offerwall.openWall('u1')).opened, false);
    assert.strictEqual((await g.payout.requestPayout({ userId: 'u1', rail: 'paypal', dollars: 1, feeDollars: 0.05, payoutIdentityRef: 'x' })).accepted, false);
  });
  await tbd('gated providers: secret-like config never configures', async () => {
    const cfg = JSON.parse(JSON.stringify(P.EMPTY_PROVIDER_CONFIG));
    cfg.tapjoyAppId = 'api_key=should-never-ship';
    const g = P.createGatedRewardsProviders(cfg);
    assert.strictEqual(g.offerwall.isConfigured(), false);
    assert.strictEqual((await g.offerwall.openWall('u1')).opened, false);
  });
  console.log(`REWARDS TESTS LANE-B ${b} PASS`);
})().catch((e) => { console.error(e); process.exit(1); });
