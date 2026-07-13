import React from 'react';
import {Image, Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {Venue, venues} from '../../domain/catalogue';
import {palette} from '../../foundation/palette';
import {HarbourHeader} from '../../ui/HarbourHeader';
import {Reveal} from '../../ui/Reveal';

export function QuayDirectory({open}: {open: (venue: Venue) => void}) {
  return <View style={styles.root}><HarbourHeader title="Harbour Places" /><View style={styles.filter}><Text style={styles.muted}>{venues.length} venues available</Text><Text style={styles.muted}>Open now  ●</Text></View><ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>{venues.map((venue, index) => <Reveal key={venue.id} delay={Math.min(index * 45, 240)}><Pressable onPress={() => open(venue)} style={styles.card}><Image source={venue.image} style={styles.image} /><View style={styles.copy}><Text style={styles.name}>{venue.name}</Text><Text style={styles.hours}>◷  {venue.hours}</Text><Text numberOfLines={1} style={styles.short}>{venue.short}</Text><Text style={styles.kind}>│ {venue.kind}</Text></View><Text style={styles.chevron}>›</Text></Pressable></Reveal>)}</ScrollView></View>;
}

const styles = StyleSheet.create({
  root: {flex: 1}, filter: {height: 43, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20}, muted: {fontSize: 11, color: palette.mist},
  list: {paddingHorizontal: 16, paddingBottom: 130}, card: {minHeight: 120, flexDirection: 'row', alignItems: 'center', backgroundColor: palette.panel, borderRadius: 18, padding: 12, marginBottom: 11, borderWidth: 1, borderColor: palette.line},
  image: {width: 92, height: 88, borderRadius: 13}, copy: {flex: 1, marginLeft: 13}, name: {color: palette.white, fontWeight: '700', fontSize: 14}, hours: {fontSize: 10, color: palette.mist, marginTop: 7}, short: {fontSize: 11, color: palette.mist, marginTop: 7}, kind: {color: palette.blue, letterSpacing: 1.4, fontSize: 9, marginTop: 9}, chevron: {fontSize: 27, color: palette.blue},
});

