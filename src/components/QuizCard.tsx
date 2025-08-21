import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import AnswerOptions from './AnswerOptions'
import { Question } from '../types'
type QuestionCard = {
question:Question
}

export default function QuizCard({question}:QuestionCard) {
  console.log()
  return (
    <View style={styles.questionCard}>
      <Text style={styles.question}>{question.title}</Text>
      <View style={{gap:5}}>
        <AnswerOptions option={question.options[0]} />
        <AnswerOptions option={question.options[1]} />
        <AnswerOptions option={question.options[2]} />
        <AnswerOptions option={question.options[3]} />

      </View>
    </View>
  )
}

const styles = StyleSheet.create({
    questionCard:{
        backgroundColor:'white',
        padding:20,
        paddingVertical:40,
        borderRadius:20,
        gap:20,
        //shadow
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
            elevation: 5,
    },
    question:{
        fontSize:24,

    }
})