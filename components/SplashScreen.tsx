import { Colors } from '@/constants/Colors';
import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native';

const SplashScreen = () => {
  return (
   <View style={styles.container}>
         
               <View style={styles.logo}>
                 <Image source={require("../assets/images/circlepaylogo.png")}
                       style={{ width: 100, height: 100 }}/>
                 <Text style={styles.text}>CirclePay</Text>
               </View>
               <View style={{}}>
                <ActivityIndicator size="small" color="#ffffff" style={styles.loader} />
              </View>
         
             </View>
  )
}

export default SplashScreen

const styles = StyleSheet.create({
  container:{
   backgroundColor:"black",
   flex:1,
   justifyContent:"center",
   alignItems:"center",
  },
  loader:{
    marginTop:20
  },
  logo:{
    flexDirection:"row",
    alignItems:"center",
    gap:10
  },
  text:{
   color:Colors.text,
   fontSize:50,
   fontWeight:"700"
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});


