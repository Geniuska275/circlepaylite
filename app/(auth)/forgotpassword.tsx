import GradientButton from '@/components/GradientButton'
import { Colors } from '@/constants/Colors'
import { fonts } from '@/constants/fonts'
import { SIZES } from '@/constants/Sizes'
import { FontAwesome6 } from '@expo/vector-icons'
import { router } from 'expo-router'
import { useState } from 'react'
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const forgotPassword = () => {

    const [show,setShow]=useState(false)
    const [email,setEmail]=useState("")
   

  return (
    <SafeAreaView style={styles.container}>
        <View style={styles.tab}>
            
              <TouchableOpacity onPress={()=>router.back()}>
              <FontAwesome6 name="arrow-left" size={24} color="#343330" />
            </TouchableOpacity>
            <TouchableOpacity>
                <Text style={{
                    color:"#417F14"
                }}>Sign Up</Text>
            </TouchableOpacity>
        </View>
        <Text style={{
            color:"#030303",
            fontSize:24,
            marginVertical:10
        }}>Password Forgotten</Text>
        <Text style={{
            color:"#696F8C",
            fontFamily:fonts.bold

        }}>We’ll send a code to your email for verification</Text>
      
      <View style={styles.inputContainer}>
        <TextInput style={styles.input}
         placeholder='Email address'
         placeholderTextColor={"#696f8c"}
         
         value={email}
         onChangeText={(text)=>setEmail(text)}
         />
    
      </View>
      <Text style={{
        color:"#696F8C",
        lineHeight:16,
        marginVertical:10,
        fontFamily:fonts.bold
      }}>Please double check the number as request will be sent to the number.</Text>
     
      <View style={{
        marginVertical:10
      }}>
      <GradientButton text="Next" onPress={()=>{{
        router.push("/(auth)/newpassword")
        console.log("new password")

      }}} width={380} height={100}/>
      </View>

      
    </SafeAreaView>
  )
}

export default forgotPassword

const styles = StyleSheet.create({
    tab:{
      flexDirection:"row",
      justifyContent:"space-between",
      alignItems:"center"
    },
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
    
     marginTop:20,
     position:"relative"

    }
})