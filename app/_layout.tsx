import { globalStyles } from '@/styles/global-styles'
import * as NavigationBar from 'expo-navigation-bar'
import { Slot } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import React from 'react'
import { Platform, View } from 'react-native'



const isAndroid = Platform.OS === 'android';
if (isAndroid) NavigationBar.setBackgroundColorAsync('black');

export default function _layout() {
  return (
    <View style={globalStyles.background}>
      <Slot />
      <StatusBar style='light' />
    </View>
  )
}