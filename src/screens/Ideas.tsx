// Ideas tab (Lane 4g): lazy-loaded from App.tsx; moved verbatim.
import React, { useState } from 'react';
import { Linking, Text, View } from 'react-native';
import { AERICK_FACEBOOK_URL, HubNavigate, hubNavigateReadiness, openAerickFacebookReadiness } from '../navigation';
import { NewsPanel } from '../LivePanels';
import { Card, Row, Btn, styles, GOLD, EMERALD, VIOLET, CYAN, STREAM_FACTS } from './shared';

export default function Ideas(props: { onNavigate: HubNavigate; refreshKey: number }) {
  const [linkNote, setLinkNote] = useState('');
  return (
    <View>
      <Text style={styles.hero}>IDEA STREAM</Text>
      <Text style={styles.tagline}>The idea stream rules, reported plain; publishing runs on Facebook, not in this app.</Text>
      <Card title="STANDING PERMISSION" accent={VIOLET} anchor="standing-permission">
        <Text style={styles.line}>On December 20, 2026 Aerick granted explicit standing permission to post the queue and every future idea as it is made, without constant approval.</Text>
        <Text style={styles.line}>Each idea names and discusses one specific researched subject, carries one vibrant verified image, and keeps its backbone and thought unpublished; exactly one accurate fun fact rides in the caption.</Text>
        <Text style={styles.note}>This screen reports the stream; publishing runs through the connected Facebook account, never from this app. Single publish, one card, verified live before the next item.</Text>
        <Btn label="Open Aerick on Facebook" accessibilityLabel={openAerickFacebookReadiness(linkNote !== '').label} color={CYAN} onPress={() => Linking.openURL(AERICK_FACEBOOK_URL).catch(() => setLinkNote(`Facebook did not open on this device; the address is ${AERICK_FACEBOOK_URL}. Nothing was sent or signed.`))} />
        {linkNote ? <Text style={styles.note} accessibilityLiveRegion="polite">{linkNote}</Text> : null}
      </Card>
      <NewsPanel limit={10} title="LIVE NEWS WIRE; THE WORLD, DATED" refreshKey={props.refreshKey} />
      <Card title="THE STREAM" accent={GOLD} anchor="idea-stream">
        {STREAM_FACTS.map((f) => (
          <Row key={f.label} left={f.label} right={f.value} />
        ))}
        <View style={styles.btnRow}>
          <Btn label="Play and learn in E School" accessibilityLabel={hubNavigateReadiness('eschool-play').label} color={EMERALD} onPress={() => props.onNavigate('E School', 'Play')} />
          <Btn label="Dated watchlist board" accessibilityLabel={hubNavigateReadiness('watchlist').label} color={CYAN} onPress={() => props.onNavigate('Watchlist')} />
        </View>
      </Card>
    </View>
  );
}
