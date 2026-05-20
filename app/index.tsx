import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import SplashScreen from '@/components/SplashScreen';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';


export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/home");
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
     <>
       <View style={styles.container}>
       
         <StatusBar style="auto" />
           <SplashScreen/>
       
           </View>
      </>
   
  );
}

const styles = StyleSheet.create({
  container:{
   backgroundColor:"black",
   flex:1,
   justifyContent:"center",
   alignItems:"center"
  },
  logo:{
    flexDirection:"row",
    alignItems:"center",
    gap:10
  },
  text:{
   color:"#ffffff",
   fontSize:50,
   fontWeight:"700"
  }
});
