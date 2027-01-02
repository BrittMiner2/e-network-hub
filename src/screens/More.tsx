// More tab (Lane 4g): lazy-loaded from App.tsx; EmojiPackCard and its
// bundled emoji image map moved with it, verbatim.
import React, { useMemo, useState } from 'react';
import { Image, Linking, Pressable, Share, Text, TextInput, View } from 'react-native';
import { ERAINBOW_INSTALL_URL, ERAINBOW_REPO_URL } from '../erainbow';
import { SectionHeader, PillButton, Chip } from '../design/components';
import { palette } from '../design/tokens';
import { AERICK_FACEBOOK_URL, AERICK_X_URL, BUSINESS_CONTACT_MAILTO, ENETWORK_DISCORD_URL, HubNavigate, channelLinkReadiness, hubNavigateReadiness } from '../navigation';
import { HubSettings, settingsToggleReadiness, toggleSetting, onboardingProgress } from '../publicReadiness';
import { PRIVACY_COPY, LEGAL_COPY } from '../publicCopy';
import { REWARDS_VISIBLE } from '../buildFlags';
import { EMOJI_PACK, EMOJI_TRUTH, EMOJI_INSTALL_ROUTES, emojiById, searchEmoji, emojiShareText, emojiSearchFieldReadiness, emojiSearchSuggestions, emojiSearchStatusLine, emojiDesignReadiness, shareEmojiReadiness } from '../emojiPack';
import { Card, Row, Btn, SurfaceFinder, styles, GOLD, EMERALD, CYAN, MAGENTA, MUTED } from './shared';
import { reduceMotionStatusLine, resolveReduceMotion } from '../anchors';

// E Network emoji pack v1; 16 original designs bundled locally (128px set).
// Static requires so Metro bundles every file; keys match src/emojiPack ids.
const EMOJI_IMAGES: Record<string, any> = {
  'e-gold': require('../../assets/emoji/01-e-gold.png'),
  'delta-change': require('../../assets/emoji/02-delta-change.png'),
  'function-wave': require('../../assets/emoji/03-function-wave.png'),
  'top-layer': require('../../assets/emoji/04-top-layer.png'),
  'command-go': require('../../assets/emoji/05-command-go.png'),
  'stage-e': require('../../assets/emoji/06-stage-e.png'),
  'turtle-speed': require('../../assets/emoji/07-turtle-speed.png'),
  'money-energy': require('../../assets/emoji/08-money-energy.png'),
  'magick-spark': require('../../assets/emoji/09-magick-spark.png'),
  'chain-break': require('../../assets/emoji/10-chain-break.png'),
  'ascendance': require('../../assets/emoji/11-ascendance.png'),
  'watchful-eye': require('../../assets/emoji/12-watchful-eye.png'),
  'heart-e': require('../../assets/emoji/13-heart-e.png'),
  'laugh-e': require('../../assets/emoji/14-laugh-e.png'),
  'fire-e': require('../../assets/emoji/15-fire-e.png'),
  'moon-e': require('../../assets/emoji/16-moon-e.png'),
};

// E Network Emoji Pack: bundled locally, browsable and searchable on this
// device. Copy route is selectable text (long-press the Discord code);
// share route sends name/meaning/install text through the system sheet and
// says plainly that the image file is not attached in this build.
function EmojiPackCard() {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(EMOJI_PACK[0].id);
  const [note, setNote] = useState('Tap a design to select it. Long-press the Discord code below to copy it; share sends the name, meaning and install route as text.');
  const results = useMemo(() => searchEmoji(query), [query]);
  const selected = emojiById(selectedId) ?? EMOJI_PACK[0];
  return (
    <Card title={`E NETWORK EMOJI PACK; ${EMOJI_PACK.length} ORIGINAL DESIGNS, ON THIS DEVICE`} accent={MAGENTA} anchor="emoji-pack">
      <Text style={styles.note}>{EMOJI_TRUTH}</Text>
      {(() => { const r = emojiSearchFieldReadiness(query, results.length); return <TextInput accessibilityLabel={r.label} accessibilityHint={r.hint} accessibilityRole="search" autoCapitalize="none" autoCorrect={false} returnKeyType="search" value={query} onChangeText={setQuery} placeholder="Search designs; try fire, moon, delta, stage" placeholderTextColor={MUTED} style={[styles.saveInput, { minHeight: 52 }]} />; })()}
      <Text style={styles.note} accessibilityLiveRegion="polite">{emojiSearchStatusLine(query, results.length)}</Text>
      {emojiSearchSuggestions(query).length ? <View style={styles.btnRow}>{emojiSearchSuggestions(query).map((term) => <Btn key={term} label={`Try ${term}`} color={CYAN} accessibilityLabel={`Search emoji designs for ${term}`} accessibilityHint={`Fills the search with ${term} and shows the matching designs below.`} onPress={() => setQuery(term)} />)}</View> : null}
      {query.trim() ? <Btn label="Clear emoji search" color={MUTED} accessibilityLabel="Clear emoji search" accessibilityHint={`Clears the query and shows all ${EMOJI_PACK.length} designs.`} onPress={() => setQuery('')} /> : null}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
        {results.map((e) => (
          <Pressable key={e.id} onPress={() => setSelectedId(e.id)} accessibilityRole="button" accessibilityLabel={emojiDesignReadiness(e, e.id === selected.id, selected.name).label} accessibilityState={{ selected: e.id === selected.id }} style={{ width: '22%', minHeight: 84, alignItems: 'center', justifyContent: 'center', borderWidth: e.id === selected.id ? 2 : 1, borderColor: e.id === selected.id ? GOLD : palette.line, borderRadius: 14, backgroundColor: palette.cardRaised, padding: 6 }}>
            <Image source={EMOJI_IMAGES[e.id]} accessible={false} style={{ width: 52, height: 52 }} resizeMode="contain" />
            <Text style={{ color: e.id === selected.id ? GOLD : MUTED, fontSize: 11, fontWeight: '800', textAlign: 'center', marginTop: 4 }}>{e.name}</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.block}>
        <Row left={selected.name} right={`:${selected.discordName}:`} color={GOLD} />
        <Text style={styles.line}>{selected.meaning}</Text>
        <Text selectable style={styles.saveCode}>{`Discord code (long-press to copy): :${selected.discordName}:`}</Text>
        <Text style={styles.note}>Bundled file: assets/emoji/{selected.file} (128px PNG, the Discord set). The full pack also carries png-512, webp-512, whatsapp-512 and telegram-512 sets for the routes below.</Text>
        <Btn label={`Share ${selected.name}; name, meaning, install route`} accessibilityLabel={shareEmojiReadiness(selected).label} color={MAGENTA} onPress={() => Share.share({ title: `E Network emoji; ${selected.name}`, message: emojiShareText(selected) }).then(() => setNote('Share sheet opened with text only; the image file itself is not attached in this build. Send the pack files from your downloads where an app needs the file.')).catch(() => setNote('Share sheet did not open; the Discord code above is selectable to copy manually. Nothing was sent.'))} />
        <Text style={styles.note} accessibilityLiveRegion="polite">{note}</Text>
      </View>
      <SectionHeader label="INSTALL ROUTES; YOUR TAPS, NAMED GATES" accent={CYAN} />
      {EMOJI_INSTALL_ROUTES.map((r) => (
        <View key={r.app} style={styles.block}>
          <Row left={r.app} right={r.files} color={CYAN} />
          <Text style={styles.note}>{r.steps}</Text>
          <Text style={styles.note}>Gate: {r.gate}</Text>
        </View>
      ))}
    </Card>
  );
}

const CHANNEL_LINKS = [
  { label: 'Facebook; Aerick', url: AERICK_FACEBOOK_URL },
  { label: 'X; @888AerickM', url: AERICK_X_URL },
  { label: 'Discord; The E Network', url: ENETWORK_DISCORD_URL },
  { label: 'E Rainbow; install and releases', url: ERAINBOW_INSTALL_URL },
  { label: 'E Rainbow; source repo', url: ERAINBOW_REPO_URL },
  { label: 'Business contact; email', url: BUSINESS_CONTACT_MAILTO },
];

export default function More(props: { onNavigate: HubNavigate; settings: HubSettings; setSettings: (next: HubSettings) => void; osReduceMotion?: boolean | null }) {
  const links = CHANNEL_LINKS;
  const [linkNote, setLinkNote] = useState('Every channel and app door in one place. Links open outside the hub; verify domains before signing or paying anything.');
  const settings = props.settings;
  const setSettings = props.setSettings;
  const ob = onboardingProgress(settings);
  return (
    <View>
      <Text style={styles.hero}>MORE</Text>
      <Text style={styles.tagline}>The doors of the network, kept in one place.</Text>
      <SurfaceFinder onNavigate={props.onNavigate} currentTab="More" />
      <SectionHeader label="CHANNELS AND APPS" accent={GOLD} />
      <Card title="CHANNELS" accent={GOLD} anchor="channels">
        {links.map((l) => (
          <Pressable key={l.url} onPress={() => Linking.openURL(l.url).catch(() => setLinkNote(`${l.label} did not open on this device; the address is ${l.url}. Nothing was sent or signed.`))} accessibilityRole="link" accessibilityLabel={channelLinkReadiness(l.label, l.url).label} style={styles.linkBtn}>
            <Text style={styles.linkText}>{l.label}</Text>
          </Pressable>
        ))}
        <Text style={styles.note} accessibilityLiveRegion="polite">{linkNote}</Text>
        <PillButton label="Back to E School; games and dapps" accessibilityLabel={hubNavigateReadiness('eschool').label} accent={EMERALD} onPress={() => props.onNavigate('E School')} />
      </Card>
      <EmojiPackCard />
      <Card title="SETTINGS; THIS DEVICE" accent={CYAN} anchor="settings">
        <Row left="Confirm destructive actions" right={settings.confirmDestructive ? 'on' : 'off'} color={CYAN} />
        {(() => { const r = settingsToggleReadiness(settings, 'confirmDestructive'); return <Btn label={`${settings.confirmDestructive ? 'Turn off' : 'Turn on'} destructive confirmation`} accessibilityLabel={r.label} accessibilityHint={r.hint} accessibilityChecked={r.checked} color={CYAN} onPress={() => setSettings(toggleSetting(settings, 'confirmDestructive'))} />; })()}
        <Row left="Large text; scales buttons, rows and titles" right={settings.largeText ? 'on' : 'off'} color={CYAN} />
        <Text style={styles.note}>Applies immediately across the app and persists on this device; Android system font scaling stacks on top.</Text>
        {(() => { const r = settingsToggleReadiness(settings, 'largeText'); return <Btn label={`${settings.largeText ? 'Turn off' : 'Turn on'} large text preference`} accessibilityLabel={r.label} accessibilityHint={r.hint} accessibilityChecked={r.checked} color={CYAN} onPress={() => setSettings(toggleSetting(settings, 'largeText'))} />; })()}
        <Row left="Reduce motion; instant card landings, still outline, no pulse" right={resolveReduceMotion(settings.reduceMotion, props.osReduceMotion).effective ? 'on' : 'off'} color={CYAN} />
        <Text style={styles.note}>{reduceMotionStatusLine(settings.reduceMotion, props.osReduceMotion)} The app switch and your system setting both count; either one on keeps landings still.</Text>
        {(() => { const r = settingsToggleReadiness(settings, 'reduceMotion', { reduceMotionStatus: reduceMotionStatusLine(settings.reduceMotion, props.osReduceMotion) }); return <Btn label={`${settings.reduceMotion ? 'Turn off' : 'Turn on'} reduce motion preference`} accessibilityLabel={r.label} accessibilityHint={r.hint} accessibilityChecked={r.checked} color={CYAN} onPress={() => setSettings(toggleSetting(settings, 'reduceMotion'))} />; })()}
        <Row left="First steps checklist" right={`${ob.done} of ${ob.total} done; ${settings.showOnboarding ? 'shown' : 'hidden'}`} color={EMERALD} />
        {(() => { const r = settingsToggleReadiness(settings, 'showOnboarding'); return <Btn label={settings.showOnboarding ? 'Hide first steps on Home' : 'Show first steps on Home'} accessibilityLabel={r.label} accessibilityHint={r.hint} accessibilityChecked={r.checked} color={EMERALD} onPress={() => setSettings(toggleSetting(settings, 'showOnboarding'))} />; })()}
      </Card>
      <Card title="PRIVACY; PLAIN AND EXACT" accent={EMERALD} anchor="privacy-terms">
        {PRIVACY_COPY.map((line) => <Text key={line} style={styles.line}>{line}</Text>)}
      </Card>
      <Card title="TERMS AND DISCLOSURES" accent={GOLD}>
        {LEGAL_COPY.map((line) => <Text key={line} style={styles.line}>{line}</Text>)}
      </Card>
      <Card title="ABOUT" accent={EMERALD} anchor="about-version">
        <Text style={styles.line}>Built for Aerick, founder of The E Network.</Text>
        <Text style={styles.note}>Version 1.1.7 source; live news and market data connected Jan 1, 2027; Android first, gold standard always. Deep links: enetworkhub://home, enetworkhub://ideas, enetworkhub://watchlist, enetworkhub://e-school, enetworkhub://e-school/world, enetworkhub://e-school/daily, enetworkhub://e-school/tools, enetworkhub://surface/minions (every Finder surface has one), {REWARDS_VISIBLE ? 'enetworkhub://rewards, ' : ''}enetworkhub://pro, enetworkhub://more, enetworkhub://emoji, enetworkhub://news, enetworkhub://market. Navigation only; no link can buy, claim, sign, or publish.</Text>
        <Chip label="Local profiles and saves stay on this device" accent={CYAN} />
      </Card>
    </View>
  );
}
