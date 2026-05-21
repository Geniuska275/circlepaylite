import { fonts } from '@/constants/fonts'
import { StyleSheet, Text, TouchableOpacity } from 'react-native'
type text={
    text:string,
    onPress:()=>void,
}
const Button = ({text ,onPress}:text) => {
  return (
    <TouchableOpacity onPress={onPress}
        style={{
          paddingVertical: 18,
          paddingHorizontal: 24,
          borderRadius: 12,
          alignItems: "center",
          backgroundColor:"#E2F7D7",
          color:"#0B1802",
          width:180,
          height:55,
          fontWeight:"bold",
          fontFamily:fonts.bold
        }}
    >
      <Text>{text}</Text>
    </TouchableOpacity>
  )
}

export default Button

const styles = StyleSheet.create({})