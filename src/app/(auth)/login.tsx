import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';

import { SafeAreaView } from 'react-native-safe-area-context';
import ButtonComp from '@/src/components/atoms/ButtonComp';
import AntDesign from '@expo/vector-icons/AntDesign';
import { router } from 'expo-router';

import CountryPicker from 'react-native-country-picker-modal';
// import { storage } from '@/src/utils/utils';

const Login = () => {
  const [visible, setVisible] = useState(false);
  const [countryName, setCountryName] = useState('India');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');

  const onNextButton = () => {
    if (phone.length < 10) {
      alert('Please enter a valid phone number');
      return;
    }
    router.push('/verify_Otp');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.heading_container}>
          <Text style={styles.heading_text}>Enter Your Phone Number</Text>
          <Text style={styles.description}>
            UniquesCHAT needs to verify your phone number.
            <Text style={styles.link}> What's my Number?</Text>
          </Text>
        </View>

        {/* Phone input with country picker */}
        <View style={styles.phoneInputContainer}>
          <TouchableOpacity
            style={styles.countrySection}
            onPress={() => setVisible(true)}
            activeOpacity={0.7}
          >
            <Text style={styles.flagEmoji}>📱</Text>
            <Text style={styles.countryCode}>{countryCode}</Text>
            <AntDesign name="caretdown" size={12} color="#555" />
          </TouchableOpacity>

          <TextInput
            style={styles.phoneInput}
            placeholder="Enter phone number"
            placeholderTextColor="#999"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
        </View>
      </View>

      <View style={styles.footer}>
        <ButtonComp title="Next" style={styles.nextButton} onPress={onNextButton} />
      </View>

      {visible && (
        <CountryPicker
          visible={true}
          onClose={() => setVisible(false)}
          onSelect={(e: any) => {
            setCountryName(e.name);
            setCountryCode(`+${e.callingCode[0]}`);
            setVisible(false);
          }}
        />
      )}
    </SafeAreaView>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingVertical: 50,
    alignItems: 'center',
    paddingHorizontal: 20,
    backgroundColor: 'black',
  },
  header: {
    gap: 40,
    width: '100%',
  },
  heading_container: {
    gap: 15,
  },
  heading_text: {
    fontSize: 20,
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  description: {
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '400',
    color: 'white',
  },
  link: {
    color: '#cc0c19ff',
  },
  phoneInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F8FA',
    borderRadius: 12,
    paddingHorizontal: 10,
    height: 55,
    borderWidth: 1,
    borderColor: '#E3E5E8',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
    elevation: 2,
  },
  countrySection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingRight: 10,
    borderRightWidth: 1,
    borderRightColor: '#E3E5E8',
  },
  flagEmoji: {
    fontSize: 18,
  },
  countryCode: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  phoneInput: {
    flex: 1,
    fontSize: 16,
    paddingHorizontal: 10,
    color: '#000',
  },
  footer: {
    width: '100%',
  },
  nextButton: {
    backgroundColor: 'white',
    paddingVertical: 15,
    borderRadius: 5,
  },
});
