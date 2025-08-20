import { StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import AntDesign from '@expo/vector-icons/AntDesign';
import { router } from 'expo-router';

import ButtonComp from '@/src/components/atoms/ButtonComp';
import OTPInput from '@codsod/react-native-otp-input';
import { storage } from '@/src/utils/utils';


// import styles from './styles'; // Assuming styles are defined in a separate file



const verify_Otp = () => {
  const [otp, setOTP] = useState('');

  const onPress = () => {
    if (otp.length < 6) {
      console.log('Invalid OTP');
      return;
    }
    console.log('OTP Entered: ', otp);
    storage.set('access_token', 'mhtrhdggetgbhncngncfddd'); // Example storage
    router.push('/home'); // Navigate to home or another screen
  };
  
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.head}>
        <AntDesign name="leftcircleo" size={24} color="white" onPress={() => router.back()} />
        <Text style={styles.headTitle}>Verify OTP</Text>
      </View>

      {/* Body */}
      <View style={styles.body}>
        <Text style={styles.otpSendText}>Code has been sent to +91 11*******85</Text>

        <OTPInput
          length={6}
          onOtpComplete={(txt) => setOTP(txt)}
          style={styles.otpContainer}
          inputStyle={styles.otpInput}
        />

        <Text style={styles.resendText}>Resend Code in 55s</Text>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <ButtonComp title="Verify" onPress={onPress} style={styles.verifyButton} />
      </View>
    </SafeAreaView>
  );
};

export default verify_Otp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1c1c1c',
    padding: 20,
    justifyContent: 'space-between',
    paddingTop: 50,
  },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingBottom: 20,
  },
  headTitle: {
    fontSize: 20,
    color: 'white',
    fontWeight: 'bold',
  },
  body: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  otpSendText: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
  },
  resendText: {
    color: '#cc0c19ff',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 10,
  },
  footer: {
    paddingBottom: 20,
    alignItems: 'center',
  },
  verifyButton: {
    backgroundColor: 'white',
    width: '100%',
    paddingVertical: 15,
    borderRadius: 5,
  },
  otpInput: {
    width: 50,
    height: 50,
    borderRadius: 10,
    backgroundColor: '#1c1c1c',
    color: 'white',
    fontSize: 20,
    textAlign: 'center',
    marginHorizontal: 5,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 20,
  },
});
