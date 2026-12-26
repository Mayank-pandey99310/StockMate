import { View, Text, useColorScheme, TextInput, StyleSheet, Pressable, FlatList } from 'react-native'
import React, { useState } from 'react'

const addItems = ({data,setData}) => {
    const Theme = useColorScheme() 
    const isDark = Theme == 'dark'
    const BGColor = isDark?'#04202E':'#E1F2FA'
    const TextColor = isDark?'#E1F2FA':'#04202E'
    const [itemName,SetItemName] = useState('')
    const [itemQuentity,SetItemQuentity] = useState('')
    const [editItemId,setEditItemId] = useState(null)
    const [isEdit,setIsEdit] = useState(false)

    const handelAddItem=()=>{
        const newItem = {
            id: Date.now(),
            name: itemName,
            stock: Number(itemQuentity)
        }
        setData((prev)=>[...prev,newItem])
         SetItemName('');
         SetItemQuentity('');
    }
    
    
    const handelEdit= (item)=>{
        SetItemName(item.name)
        setEditItemId(item.id)
        SetItemQuentity(item.quentity)
        setIsEdit(true)
    }

    const handleUpdate = ()=>{
        setData(data.map((item)=>item.id == editItemId?{...item,stock: itemQuentity}:item))
        SetItemName('')
        SetItemQuentity('')
    }

    const handelDelete= (id)=>{
        setData(data.filter((item)=> item.id != id ))
    }
    
  return (
    <View style={{flex:1}} >
        <View style={Styles.createItemContaainer} >
        <TextInput 
          placeholder='Enter Item name'
          style={Styles.itemNameInput}
          value={itemName}
          onChangeText={(item)=>SetItemName(item)} />
         <TextInput 
          placeholder='Enter Item Quentity'
          style={Styles.itemNameInput}
          value={itemQuentity}
          onChangeText={(item)=>SetItemQuentity(item)}
           />
        <Pressable style={Styles.button} onPress={()=>isEdit?handleUpdate():handelAddItem()} >
            <Text style={[{color:TextColor},Styles.buttonText]} >{isEdit?'Edit Item':'Add Item'}</Text>
        </Pressable>

        </View>

    <View style={{flex:1}} >

      <Text style={[{color:TextColor},Styles.title]} >Items</Text>

      <FlatList 
      data={data} 
      keyExtractor={(item)=> item.id} 
      
      renderItem={({item})=>(
        <View  style={[Styles.itemContainer,item.stock<10?{backgroundColor:'#FDE8E7'}:{backgroundColor:'#E4F5E8'}]} >
            <Text style={{color:'black'}} >{item.name}</Text>
            <View style={Styles.itemButtonCOntainer} >
            <Text style={{color:'black'}} >{item.stock}</Text>
            <Pressable onPress={()=>handelEdit(item)} >
                <Text>Edit</Text>
            </Pressable>
            <Pressable onPress={()=>handelDelete(item.id)} >
                <Text>Delete</Text>
            </Pressable>
            </View>
        </View>
        )
      }
       ItemSeparatorComponent={() => <View style={{ height: 10 }} />} />

    </View>


    </View>
  )
}

export default addItems

const Styles = StyleSheet.create({
    itemNameInput:{
        borderWidth:1,
        borderColor:'rgb(213, 241, 192)',
        borderRadius:7,
        paddingHorizontal:'4%',
        paddingVertical:'3%',
    },
    itemQuentityInput:{
        borderWidth:1,
        borderColor:'rgb(213, 241, 192)',
        borderRadius:7,
        paddingHorizontal:'4%',
        paddingVertical:'3%',
    },
    createItemContaainer:{
        gap:10
    },
    button:{
        backgroundColor:'#00ACB4',
        paddingHorizontal:'2%',
        paddingVertical:'3%',
        alignItems:'center',
        justifyContent:'center',
        borderRadius:10
    },
    buttonText:{
        fontSize:15,
        fontWeight:'700'
    },
     itemContainer:{
        flexDirection:'row',
        justifyContent:'space-between',
        paddingHorizontal:15,
        paddingVertical:10,
        borderRadius:10,
    },
    titleContainer:{
        flexDirection:'row',
        justifyContent:'space-between',
        padding:10,

    },
    title:{
        fontSize:15,
        margin:10,
        fontWeight:'bold'
    },
    itemButtonCOntainer:{
        flexDirection:'row',
        gap:10
    }
})