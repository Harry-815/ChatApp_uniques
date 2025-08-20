import { StyleSheet, Text, } from 'react-native'
import { Stack } from 'expo-router'
import React from 'react'

const AUthStack = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index"/>
      <Stack.Screen name="terms_agree" />
      <Stack.Screen name="login" />
      <Stack.Screen name="verify_otp" />
      
    </Stack>
  )
}

export default AUthStack

const styles = StyleSheet.create({})