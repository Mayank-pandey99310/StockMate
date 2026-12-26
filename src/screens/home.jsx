import { View, Text, StyleSheet, useColorScheme, Pressable } from 'react-native'
import React, { useState } from 'react'
import AllItems from "./allItems"
import AddItems from "./addItems"

const home = () => {

   const Theme = useColorScheme() 
    const isDark = Theme == 'dark'
    const BGColor = isDark?'#0000':'#F7F9FC'
    const TextColor = isDark?'#E1F2FA':'#04202E'

    const [view,setView] = useState(0)
    const [data,setData] = useState([
  { id: 1, name: "Rice", stock: 5000, unit: "kg" },
  { id: 2, name: "Wheat", stock: 3500, unit: "kg" },
  { id: 3, name: "Sugar", stock: 1200, unit: "kg" },
  { id: 4, name: "Flour", stock: 800, unit: "kg" },
  { id: 5, name: "Milk Powder", stock: 650, unit: "kg" },
  { id: 6, name: "Ghee", stock: 200, unit: "kg" },
  { id: 7, name: "Eggs", stock: 300, unit: "dozen" },
  { id: 8, name: "Bread", stock: 150, unit: "pieces" },
  { id: 9, name: "Apples", stock: 450, unit: "kg" },
  { id: 10, name: "Oranges", stock: 380, unit: "kg" },
  { id: 11, name: "Bananas", stock: 290, unit: "kg" },
  { id: 12, name: "Milk", stock: 2, unit: "liters" }
])

  return (
    <View style={Styles.container} >
      <Text style={[Styles.title,{color:TextColor}]} >DashBoard</Text>
      <View style={Styles.buttonContainer} >
       <Pressable style={[Styles.button,view == 0?{backgroundColor:'#0F766E'}:null]} onPress={()=>setView(0)}   >
        <Text style={[{color:'#04202E'},view == 0?{color:'#ffffff'}:null]} >All Items</Text>
       </Pressable>
       <Pressable style={[Styles.button,view == 1?{backgroundColor:'#0F766E'}:null]}  onPress={()=>setView(1)} >
        <Text style={[{color:'#04202E'},view == 1?{color:'#ffffff'}:null]} >Low Stock</Text>
       </Pressable>
       <Pressable style={[Styles.button,view == 2?{backgroundColor:'#0F766E'}:null]} onPress={()=>setView(2)} >
        <Text style={[{color:'#04202E'},view == 2?{color:'#ffffff'}:null]} >Add Items</Text>
       </Pressable>
      </View>
      {view === 0?<AllItems data={data} />:null}
      {view === 1?<AllItems data={data.filter((item)=> item.stock<10)} />:null}
      {view === 2?<AddItems data={data} setData={setData} />:null}
    </View>
  )
}

export default home

const Styles = StyleSheet.create({
  title:{
    fontSize:20,
    fontWeight:'bold',
  },
  container:{
    gap:5,
    flex:1
  },
  buttonContainer:{
    flexDirection: 'row',
    gap: 10,
    padding:10
  },
  button:{
    backgroundColor:'#E2E8F0',
    borderRadius:50,
    paddingHorizontal:10,
    paddingVertical:5,
  }
})