import { LinearGradient } from "expo-linear-gradient";
import { Text, TouchableOpacity, ViewStyle } from "react-native";
type buttonType={
  width: number | string,
  height: number | string,
  text:string,
  onPress:()=>void
}
export default function GradientButton({width,height,text,onPress}:buttonType) {
  const buttonStyle = { width, height } as ViewStyle;
  return (
    <TouchableOpacity style={buttonStyle} onPress={onPress}>
      <LinearGradient
        colors={["#82FD28", "#4F9A18"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{
          paddingVertical: 18,
          paddingHorizontal: 24,
          borderRadius: 12,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "black", fontWeight: "600" }}>
          {text}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}