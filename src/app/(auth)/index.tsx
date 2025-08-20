import { StyleSheet, Text, View, Image, ActivityIndicator } from 'react-native';
import React, { useState, useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { router } from 'expo-router';

const Index = () => {
  const [isLoading, setIsLoading] = useState(false);

  let navigate_to_welcome = () => {
    router.push('/(auth)/terms_agree');
  };

  let loading_timeout = () => {
    setIsLoading(true);
    setTimeout(navigate_to_welcome, 3000);
  };

  useEffect(() => {
    setTimeout(loading_timeout, 2000);
    
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}></View>

      <View style={styles.body}>
        <Image
          style={styles.logo_style}
          source={require('@/src/assets/images/icon.png')}
        />
        <Text style={{ fontSize: 30, fontWeight: 'bold', color: '#fdfcfcff' }}>
          UniquesCHAT
        </Text>
      </View>

      <View style={styles.footer}>
        {isLoading ? (
          <>
            <ActivityIndicator size={48} color={'#cc0c19ff'} />
            <Text style={{ fontSize: 16, color: '#fbfcfcff' }}>Loading....</Text>
          </>
        ) : (
          <>
            <Text style={styles.from_text}>from</Text>
            <Text style={styles.facebook_text}>SVIET OFFICIAL</Text>
          </>
        )}
      </View>
    </SafeAreaView>
  );
};

export default Index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#00070aff',
    justifyContent: 'space-between',
    paddingVertical: 50,
  },
  footer: {
    height: verticalScale(50),
    width: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  body: {
    alignItems: 'center',
  },
  from_text: {
    fontSize: 12,
    color: '#867373',
    fontWeight: 'bold',
  },
  facebook_text: {
    fontSize: moderateScale(14),
    color: 'white',
    fontWeight: 'bold',
  },
  logo_style: {
    width: moderateScale(150),
    height: moderateScale(120),
    borderRadius: 10,
    marginBottom: 20,
  },
});
