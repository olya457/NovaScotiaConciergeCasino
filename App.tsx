import React from 'react';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {NorthstarNavigator} from './src/navigation/NorthstarNavigator';

export default function App() {
  return <SafeAreaProvider><NorthstarNavigator /></SafeAreaProvider>;
}
