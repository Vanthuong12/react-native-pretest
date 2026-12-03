import React,{useState} from 'react';
import {View,Text,TextInput,TouchableOpacity} from 'react-native';

export default function App(){
 const [text,S]=useState('');
 const [result,R]=useState('Chưa lưu nội dung');
 return <View style={{flex:1,justifyContent:'center',padding:20}}>
  <Text>GHI NHỚ NHANH</Text>
  <TextInput placeholder="Nhập nội dung" value={text} onChangeText={S} style={{borderWidth:1,padding:10}}/>
  {['XÓA','LƯU'].map((v,i)=><TouchableOpacity style={{backgroundColor:'gray',padding:10,marginTop:5}} onPress={()=>i?(text.trim()&&R('Nội dung đã lưu: '+text.trim())):(S(''),R('Chưa lưu nội dung'))}><Text style={{color:'white'}}>{v}</Text></TouchableOpacity>)}
  <Text>{result}</Text>
 </View>;
}