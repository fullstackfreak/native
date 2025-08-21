import { View, Text, StyleSheet } from 'react-native'
import React from 'react'

type AnserOptionProps = {
  option:string;
}
export default function AnswerOptions({option} :AnserOptionProps ) {
  return (
    <View style={style.container}>
      <Text>{option}</Text>
    </View>
  )
}

const style = StyleSheet.create({
  container:{
    borderWidth:1,
    padding:20,
    borderColor:'lightgray',
    borderRadius:100
  }
})