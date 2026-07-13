import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {useEffect, useState} from 'react';
import {Image, Linking, Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {artwork} from '../../foundation/assets';
import {palette} from '../../foundation/palette';
import {PrismButton} from '../../ui/PrismButton';
import {Reveal} from '../../ui/Reveal';

const stayKey = '@nova-cove/reservation-linked/v1';

function MosaicCode() {
  const dark = new Set([0,1,2,4,6,8,10,11,12,14,15,18,20,22,24,25,26,28,30,32,34,35,36,38,40,41,42,44,46,48,49,50,51,53,55,57,58,60,62,63,64,65,66,68,70,72,74,76,77,78,80]);
  return <View style={styles.qr}>{Array.from({length: 81}, (_, i) => <View key={i} style={[styles.qrCell, dark.has(i) && styles.qrDark]} />)}</View>;
}

export function TideWelcome() {
  const [linked, setLinked] = useState(false);
  useEffect(() => {AsyncStorage.getItem(stayKey).then(value => setLinked(value === 'yes'));}, []);
  const connect = async () => {await AsyncStorage.setItem(stayKey, 'yes'); setLinked(true);};
  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.head}><Text style={styles.eyebrow}>CASINO NOVA SCOTIA</Text><Text style={styles.greeting}>Good Evening, Guest</Text></View>
      <Image source={artwork.home} style={styles.hero} />
      <Reveal style={styles.card}>
        {linked ? <>
          <View style={styles.resRow}><View><Text style={styles.kicker}>RESERVATION</Text><Text style={styles.code}>SLA-479</Text><Text style={styles.active}>● ACTIVE STAY</Text></View><MosaicCode /></View>
          <View style={styles.rule} />
          <View style={styles.detailRow}><View><Text style={styles.kicker}>CHECK-IN</Text><Text style={styles.value}>Jul 10, 2026</Text><Text style={styles.muted}>After 3:00 PM</Text></View><View><Text style={styles.kicker}>CHECK-OUT</Text><Text style={styles.value}>Jul 14, 2026</Text><Text style={styles.muted}>Before 11:00 AM</Text></View></View>
          <View style={styles.detailRow}><View><Text style={styles.kicker}>ROOM NUMBER</Text><Text style={styles.value}>Room 1214</Text><Text style={styles.muted}>Harbour View</Text></View><View><Text style={styles.kicker}>FLOOR</Text><Text style={styles.value}>12th Floor</Text><Text style={styles.muted}>North Wing</Text></View></View>
        </> : <>
          <Text style={styles.kicker}>RESERVATION DETAILS</Text>
          <Text style={styles.prompt}>Scan your booking QR code to confirm your stay and unlock your reservation details.</Text>
          <View style={styles.rule} />
          <PrismButton label="SCAN BOOKING QR" onPress={connect} />
        </>}
      </Reveal>
      <Text style={styles.sectionLabel}>LOCATION</Text>
      <Pressable onPress={() => Linking.openURL('https://maps.apple.com/?q=Casino+Nova+Scotia')} style={styles.mapWrap}>
        <Image source={artwork.map} style={styles.map} />
        <View style={styles.mapBadge}><Text style={styles.pin}>📍</Text><Text style={styles.mapText}>Open in Maps</Text></View>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {paddingBottom: 130},
  head: {paddingHorizontal: 20, paddingTop: 22, paddingBottom: 18},
  eyebrow: {fontSize: 10, color: palette.blue, letterSpacing: 2, fontWeight: '700'},
  greeting: {fontSize: 23, color: palette.white, fontWeight: '700', marginTop: 12},
  hero: {width: '100%', height: 195, resizeMode: 'cover'},
  card: {margin: 16, backgroundColor: palette.panel, padding: 16, borderRadius: 20, borderWidth: 1, borderColor: palette.line},
  kicker: {fontSize: 9, letterSpacing: 1.6, color: palette.mist, marginBottom: 8},
  prompt: {color: palette.white, fontSize: 16, lineHeight: 28, fontWeight: '700', letterSpacing: 1},
  rule: {height: 1, backgroundColor: palette.line, marginVertical: 14},
  resRow: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  code: {color: palette.white, fontSize: 22, fontWeight: '800'},
  active: {color: palette.blue, fontSize: 10, marginTop: 6},
  qr: {width: 90, height: 90, padding: 7, backgroundColor: palette.white, flexDirection: 'row', flexWrap: 'wrap'},
  qrCell: {width: '11.11%', height: '11.11%'}, qrDark: {backgroundColor: '#02050A'},
  detailRow: {flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14},
  value: {color: palette.white, fontSize: 13}, muted: {color: palette.mist, fontSize: 11, marginTop: 5},
  sectionLabel: {marginHorizontal: 17, marginBottom: 9, fontSize: 9, color: palette.mist, letterSpacing: 1.6},
  mapWrap: {height: 205, marginHorizontal: 16, borderRadius: 20, overflow: 'hidden', borderWidth: 1, borderColor: palette.line},
  map: {width: '100%', height: '100%', resizeMode: 'cover'},
  mapBadge: {position: 'absolute', alignSelf: 'center', bottom: 14, borderRadius: 18, paddingVertical: 8, paddingHorizontal: 13, backgroundColor: 'rgba(5,12,24,0.88)', flexDirection: 'row', alignItems: 'center'},
  pin: {fontSize: 13, marginRight: 6}, mapText: {color: palette.white, fontSize: 12},
});

