import React, { useEffect, useState } from 'react';
import { Stack, Redirect } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
// import { s } from 'react-native-size-matters';
import { storage } from '@/src/utils/utils';

SplashScreen.preventAutoHideAsync();

const RootLayout = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [appReady, setAppReady] = useState(false);
  const access_token=storage.getString("access_token");



  useEffect(() => {
    const prepare = async () => {
      // Simulate checking login status (replace with real check)
      await new Promise(resolve => setTimeout(resolve, 500));
      // Example: set login status here
      setIsLogin(false);
      setAppReady(true);
      await SplashScreen.hideAsync();
      
    };
    prepare();
  }, []);


  useEffect(() => {
    console.log("Access Token:", access_token);
    if (access_token) {
      setIsLogin(true);
    }

  }, [access_token] );

  if (!appReady) return null; // Keep splash until ready

  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
      </Stack>

      {isLogin ? (
        <Redirect href="/(main)_layout" />
      ) : (
        <Redirect href="/(auth)" />
      )}
    </>
  );
};

export default RootLayout;
