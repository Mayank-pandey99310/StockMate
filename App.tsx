import { View, Text, StyleSheet, useColorScheme } from 'react-native'
import React from 'react'
import Home from "./src/screens/home"


const App = () => {


  const Theme = useColorScheme() 
  const isDark = Theme == 'dark'
  const BGColor = isDark?'black':'white'
  return (
    <View style={[Styles.container,{backgroundColor:BGColor}]} >
      <Home/>
    </View>
  )
}

export default App

const Styles = StyleSheet.create({
  container:{
    height:'100%',
    width: '100%',
    padding:'4%',
    paddingTop:'15%',
    flex:1
  },
})