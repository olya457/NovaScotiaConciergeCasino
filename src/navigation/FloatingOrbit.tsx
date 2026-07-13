import React from 'react';
import {Platform, Pressable, StyleSheet, Text, View} from 'react-native';
import {palette} from '../foundation/palette';
import {OrbitKey} from './routeTypes';

const items: {key: OrbitKey; icon: string; label: string}[] = [
  {key: 'TideWelcome', icon: '⚓', label: 'Stay'},
  {key: 'QuayDirectory', icon: '🏛️', label: 'Places'},
  {key: 'ConstellationAtlas', icon: '🗺️', label: 'Map'},
  {key: 'GalleyMarket', icon: '🍽️', label: 'Dining'},
  {key: 'BerthKeeper', icon: '🚙', label: 'Parking'},
  {key: 'LumenCabin', icon: '💡', label: 'Lighting'},
];

export function FloatingOrbit({active, onChange}: {active: OrbitKey; onChange: (key: OrbitKey) => void}) {
  return (
    <View style={styles.anchor} pointerEvents="box-none">
      <View style={styles.dock}>
        {items.map(item => {
          const chosen = item.key === active;
          return (
            <Pressable key={item.key} onPress={() => onChange(item.key)} style={styles.item} accessibilityRole="button" accessibilityState={{selected: chosen}}>
              <View style={[styles.iconHalo, chosen && styles.iconHaloActive]}><Text style={styles.icon}>{item.icon}</Text></View>
              <Text numberOfLines={1} style={[styles.label, chosen && styles.labelActive]}>{item.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  anchor: {position: 'absolute', left: 12, right: 12, bottom: Platform.OS === 'android' ? 30 : 20},
  dock: {height: 72, borderRadius: 24, backgroundColor: 'rgba(21,39,66,0.98)', borderWidth: 1, borderColor: palette.line, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 4, shadowColor: '#000', shadowOpacity: 0.45, shadowRadius: 18, shadowOffset: {width: 0, height: 9}, elevation: 16},
  item: {flex: 1, height: 64, alignItems: 'center', justifyContent: 'center'},
  iconHalo: {width: 35, height: 35, borderRadius: 13, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'transparent'},
  iconHaloActive: {backgroundColor: palette.blueDeep, borderColor: '#73A8F4'},
  icon: {fontSize: 18},
  label: {fontSize: 8, color: palette.mist, marginTop: 1},
  labelActive: {color: '#83B4FF', fontWeight: '700'},
});
