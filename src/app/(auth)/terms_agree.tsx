import { StyleSheet, Text, View,Image} from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import ButtonComp from '@/src/components/atoms/ButtonComp'
import { router } from 'expo-router'
// import { VerticalScale, ModerateScale } from 'react-native-size-matters'

const terms_agree = () => {

  const onAgree = () => {
    router.push('/(auth)/login'); // Navigate to login screen on agreementr
  };

  return (
    < SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcome_text}>Welcome To UniquesCHAT</Text>

        <Image style={styles.image_style} resizeMode='contain' source={require('@/src/assets/images/qrcode.png')}></Image>

        <Text style={styles.description_text}>
          Read Our <Text style={styles.link_text}>Privacy Policy</Text> . Tab "Agree and continue " to accept the <Text style={styles.link_text}>Terms of service</Text></Text>

        <View style={{width:300}}>
          <ButtonComp title="AGREE AND CONTINUE" onPress={onAgree} />
        </View>

      </View>
      <View style={styles.footer}>
       <Text style={styles.from_text}>from</Text>
       <Text style={styles.facebook_text}>SVIET OFFICIAL</Text>
      </View>
    </SafeAreaView>
  )
}

export default terms_agree

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:"#00070aff",
    alignItems:"center",
    justifyContent:"space-between",
    paddingVertical:70,
    paddingHorizontal:20,
  },
  header:{
    flex:1,
    alignItems:"center",
    gap:40,
    
  },
  footer:{
    flex:1,
    alignItems:"center",
    justifyContent:"flex-end",
    
  },
  from_text:{
     fontSize: 12,
    color: '#cc0c19ff',
    fontWeight: 'bold',
  },
  facebook_text:{
     fontSize: 14,
     color: 'white',
     fontWeight: 'bold',
  },

  welcome_text:{
    fontSize: 25,
    fontWeight: 'bold',
    color: '#f9f6f6ff',
    textAlign: 'center',
  },

  image_style: {
    width: 250,
    height: 250,
    marginBottom: 20,
    borderRadius: 200,
  },

  description_text: {
    fontSize: 13,
    color: 'white',
    textAlign: 'center',
    paddingHorizontal: 20,

  },

  link_text:{
    color:"#cc0c19ff"
  }
})