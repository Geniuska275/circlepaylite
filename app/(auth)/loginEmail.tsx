import GradientButton from '@/components/GradientButton'
import { Colors } from '@/constants/Colors'
import { fonts } from '@/constants/fonts'
import { SIZES } from '@/constants/Sizes'
import { Ionicons } from "@expo/vector-icons"
import Feather from '@expo/vector-icons/Feather'
import { router } from 'expo-router'
import { useRef, useState } from 'react'
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
const loginEmail = () => {
    const phoneInput=useRef()
    const [phone,setPhone]=useState("")
    const [show,setShow]=useState<boolean>(false)
    const [password,setPassword]=useState("")
    const [email,setEmail]=useState("")

  return (
    <SafeAreaView style={styles.container}>
      <Image source={require("../../assets/images/circlepaylogo.png")} style={styles.img}/>
      <View>
        <Text style={styles.welcome}>Welcome Back!</Text>
        <Text style={styles.text}>Let’s get your savings up!</Text>
      </View>
      {/* <View style={styles.phone}>
       <PhoneInput
       ref={phoneInput}
       defaultValue={phone}
       defaultCode='NG'
       layout='first'
       onChangeFormattedText={setPhone}
       containerStyle={styles.phoneContainer}
       textContainerStyle={styles.phoneText}
       />   
      </View> */}

       <View style={styles.inputContainer}>
        <TextInput style={styles.input}
         placeholder='Email Address'
         placeholderTextColor={"#696f8c"}
       
         value={password}
         onChangeText={(text)=>setEmail(text)}
         />
    
      </View>
      <View style={styles.inputContainer}>
        <TextInput style={styles.input}
         placeholder='Password'
         placeholderTextColor={"#696f8c"}
         secureTextEntry={!show}
         value={password}
         onChangeText={(text)=>setPassword(text)}
         />
        <View style={styles.icons}>
            <TouchableOpacity onPress={()=>setShow(!show)}>
            {show ?<Ionicons name="eye-outline" size={"25"} color={"#696f8c"}/>:
            <Ionicons name="eye-off-outline" size={"25"} color={"#696f8c"}/>}
            </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity 
      onPress={()=>router.push("/(auth)/forgotpassword")}
      >
      <Text style={styles.forgot}>Forgot Password ?</Text>
      </TouchableOpacity>
      <View style={{
        marginVertical:10
      }}>
      <GradientButton text="Log in" width={380} height={100}/>
      </View>
      
      <TouchableOpacity style={{
        flexDirection:"row",
        gap:10,
        alignItems:"center",
        alignSelf:"center"
      }}
              onPress={() => router.push("/(auth)/login")}
      
      >
        <Feather name="phone-call" size={30} color="black" />
        <Text style={{
            textDecorationLine:"underline",
            fontSize:26,
            fontFamily:fonts.bold
        }}>Continue with Phone Number</Text>
      </TouchableOpacity>
    </SafeAreaView>
  )
}

export default loginEmail

const styles = StyleSheet.create({
    icons:{
     position:"absolute",
     right:20,
     top:10,
    },
    forgot:{
      color:"#417F14",
      alignSelf:"flex-end",
      textDecorationLine:"underline",
      marginTop:10,
      fontFamily:fonts.bold,
      marginRight:15
    },
    container:{
        flex:1,
        backgroundColor:Colors.primary_bg,
        padding:30
      
    },
    img:{
        width:40,
        height:40
    },
    welcome:{
       color:"#101840",
       marginTop:25,
       fontSize:24,
       fontWeight:"bold",
       fontFamily:fonts.bold
    },
    text:{
        color:"#696f8c",
         fontFamily:fonts.bold,
         marginTop:8
    },
    phone:{

    },
    phoneText:{
    backgroundColor: "#fff",
    paddingVertical: 0,
    },
    phoneContainer:{
        flex: 1,
    width: '100%',
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: SIZES.small,
    overflow: "hidden",
    paddingHorizontal: SIZES.xSmall / 6,
    paddingVertical: SIZES.xSmall / 2,
    },
    input:{
        width:380,
        borderColor:"#E6E8F0",
        borderWidth:1,
        height:50,
        paddingLeft:10,
        backgroundColor:"#ffffff",
        borderRadius:10

    },
    inputContainer:{
    
     marginVertical:10,
     position:"relative"

    }
})