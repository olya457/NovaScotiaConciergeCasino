import {NativeStackScreenProps} from '@react-navigation/native-stack';
import React from 'react';
import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import {palette} from '../../foundation/palette';
import {RootStack} from '../../navigation/routeTypes';
import {HarbourHeader} from '../../ui/HarbourHeader';
import {ScreenFrame} from '../../ui/ScreenFrame';

export function CoveLedger({navigation, route}: NativeStackScreenProps<RootStack, 'CoveLedger'>) {
  const venue = route.params.venue;
  return <ScreenFrame><HarbourHeader title={venue.name} back={() => navigation.goBack()} /><ScrollView contentContainerStyle={styles.content}><Image source={venue.image} style={styles.hero} /><Text style={styles.title}>{venue.name}</Text><Text style={styles.hours}>◷  {venue.hours}</Text><Text style={styles.short}>{venue.short}</Text><View style={styles.line} /><Text style={styles.detail}>{venue.detail}</Text><View style={styles.note}><Text style={styles.noteIcon}>✦</Text><Text style={styles.noteText}>Our concierge can help arrange reservations and answer venue questions.</Text></View></ScrollView></ScreenFrame>;
}

const styles = StyleSheet.create({content: {padding: 18, paddingBottom: 40}, hero: {width: '100%', aspectRatio: 1.85, borderRadius: 20, alignSelf: 'center'}, title: {color: palette.white, fontSize: 23, fontWeight: '800', marginTop: 18}, hours: {color: palette.mist, fontSize: 12, marginTop: 8}, short: {color: '#D7DEEA', fontSize: 14, marginTop: 8}, line: {height: 1, backgroundColor: palette.line, marginVertical: 18}, detail: {color: palette.white, fontSize: 14, lineHeight: 23}, note: {marginTop: 22, padding: 16, borderRadius: 16, backgroundColor: palette.panel, flexDirection: 'row'}, noteIcon: {color: palette.gold, fontSize: 18, marginRight: 10}, noteText: {color: palette.mist, fontSize: 12, lineHeight: 18, flex: 1}});
