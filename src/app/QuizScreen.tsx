import { View, Text, StyleSheet, SafeAreaView, Pressable } from "react-native";
import React from "react";
import QuizCard from "../components/QuizCard";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import questions from "../questions";

const question = questions[0];


export default function QuizScreen() {
  return (
    <SafeAreaView style={style.page}>
      <View style={style.container}>
        {/* Header */}
        <View >
          <Text style={style.title}>Question 1/5</Text>
        </View>
        {/* Body */}
        <View>
          <QuizCard question={question}/>
          {/* Time */}
          <Text style={style.time}>20 Sec</Text>
        </View>
        {/* Footer */}
        <Pressable
          onPress={() => console.log("clicked")}
          onLongPress={() => console.warn("LONG PRESS")}
          style={style.button}
        >
          <Text style={style.buttonText}>Next</Text>
          <FontAwesome6
            name="arrow-right-long"
            size={16}
            color="white"
            style={style.buttonIcon}
          />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const style = StyleSheet.create({
  container: {
    backgroundColor: "#FDFEF4",
    flex: 1,
    justifyContent: "space-between",
    padding: 20,
  },
  page: {
    flex: 1,
  },
  title: {
    textAlign: "center",
    color: "#005055",
    paddingTop:100

  },
  time: {
    textAlign: "center",
    marginTop: 15,
    color: "#005055",
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#005055",
    padding: 20,
    borderRadius: 100,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "500",
    fontSize: 16,
    letterSpacing: 1.5,
  },
  buttonIcon: {
    position: "absolute",
    right: 20,
  },
});
