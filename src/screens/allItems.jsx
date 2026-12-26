import { View, Text, useColorScheme, StyleSheet, FlatList } from 'react-native'
import React from 'react'

const allItems = ({data}) => {
    
    const Theme = useColorScheme() 
    const isDark = Theme == 'dark'
    const BGColor = isDark?'#04202E':'#E1F2FA'
    const TextColor = isDark?'#E1F2FA':'#04202E'

  return (
    <View style={{flex:1}} >

      <View style={Styles.titleContainer}  >
        <Text style={{color:TextColor}} >Item</Text>
        <Text style={{color:TextColor}} >Quentity</Text>
      </View>
    
      <FlatList 
      data={data} 
      keyExtractor={(item)=> item.id} 
      
      renderItem={({item})=>(
        <View  style={[Styles.itemContainer,item.stock<10?{backgroundColor:'#FDE8E7'}:{backgroundColor:'#E4F5E8'}]} >
            <Text style={{color:'black'}} >{item.name}</Text>
            <Text style={{color:'black'}} >{item.stock} {item.unit}</Text>
        </View>
        )
      }
       ItemSeparatorComponent={() => <View style={{ height: 10 }} />} 
       showsVerticalScrollIndicator={true}/>

    </View>
  )
}

const Styles = StyleSheet.create({
    itemContainer:{
        flexDirection:'row',
        justifyContent:'space-between',
        paddingHorizontal:15,
        paddingVertical:10,
        borderRadius:7,
    },
    titleContainer:{
        flexDirection:'row',
        justifyContent:'space-between',
        padding:10,

    },
})

export default allItems