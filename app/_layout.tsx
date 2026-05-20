import SplashScreenComponent from "@/components/SplashScreen";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { View } from "react-native";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [appReady, setAppReady] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
   const [loaded] = useFonts({
    Regular: require("../assets/fonts/Geist-Italic-VariableFont_wght.ttf"),
    Bold: require("../assets/fonts/Geist-VariableFont_wght.ttf"),
  });

    useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  useEffect(() => {
    async function prepare() {
      // Show splash for 10 seconds
      await new Promise((res) => setTimeout(res, 1000));
      
      setShowSplash(false);
      setAppReady(true);
      await SplashScreen.hideAsync();
    }

    prepare();
  }, []);

  if (showSplash) {
    return (
      <View style={{ backgroundColor: "#000000", flex: 1, justifyContent: "center", alignItems: "center" }}>
        <StatusBar style="auto" />
        <SplashScreenComponent />
      </View>
    );
  }

  if (!appReady) return null;

  return <Stack screenOptions={{ headerShown: false }} />;
}