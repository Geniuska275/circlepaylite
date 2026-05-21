import Button from '@/components/Button'
import GradientButton from '@/components/GradientButton'
import { Colors } from '@/constants/Colors'
import { fonts } from '@/constants/fonts'
import { router } from "expo-router"
import { Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
const home = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.bars}>
      <View style={styles.bar}></View>
      <View style={styles.bar1}></View>
      <View style={styles.bar1}></View>
      </View>
    <TouchableOpacity
  style={{
    alignSelf: "flex-end",
  }}
          onPress={() => router.push("/login2")}
>
  <Text
    style={styles.skip}
  >
    Skip now
  </Text>
</TouchableOpacity>

<View>
  <Image source={require("./../assets/images/money.png")}
   style={styles.moneyImage}/>
</View>
<View>
  <Text style={styles.welcomeText}>Welcome to Smart &</Text>
  <Text style={styles.smart}>Social Savings</Text>
</View>
<View>
  <Text style={styles.circleText}>With CirclePay, you can save with friends collaboratively and individually.</Text>
</View>
  <View style={styles.button}>
    <GradientButton width={180} height={80} text='Get Started'/>
    <Button text="Login" onPress={() =>{
      console.log("fire!!")
       router.push("/(auth)/login")
       }} />

  </View>
    <View style={styles.license}>
      <Text style={styles.licenseText}>Licensed by Central Bank of Nigeria</Text>
      <Image source={require("./../assets/images/coat.png")}
      style={{width:20,height:20}}/>
    </View>
      </SafeAreaView>
  )
}

export default home

const styles = StyleSheet.create({
  skip:{
      textDecorationLine: "underline",
      marginRight:20,
      fontFamily:fonts.bold,
      marginTop:20,
      color:"#00C843"
    },
  moneyImage:{
    width:300,
    height:300,
    alignSelf:"flex-end",
    marginTop:60
   },
  smart:{
    fontSize:46,
    fontWeight:"bold",
    marginHorizontal:20,
    // fontFamily:fonts.bold,
    color:"#68CB20"
  },
  welcomeText:{
    fontSize:46,
    fontWeight:"bold",
    width:300,
    marginHorizontal:20,
    marginTop:70,
    fontFamily:fonts.bold
  },
  circleText:{
    marginHorizontal:20,
    color:"#474D66",
    fontSize:16
  },
  licenseText:{

        color:"#696f8c",
        fontSize:12,
        fontWeight:"700",
        fontFamily:fonts.bold

  },
  license:{
   flexDirection:"row",
   alignSelf:"center",
   alignItems:"center",
   gap:10

  },

  container:{
    paddingTop:20,
    flex:1,
    backgroundColor:Colors.primary_bg,
  },
  bar:{
    width:130,
    backgroundColor:"#2448ff",
    padding:2,
    borderRadius:20,
    
  },
  button:{
   flexDirection:"row",
   marginTop:30,
   marginHorizontal:20,
   gap:20
  },
   bar1:{
    width:120,
    backgroundColor:"#E6E8F0",
    padding:2,
    borderRadius:20,
    
  },
  bars:{
    flexDirection:"row",
    justifyContent:"space-around",
    alignItems:"center",
    marginTop:10,
    alignSelf:"center",
    gap:20,
   
  }
})