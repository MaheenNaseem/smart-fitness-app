import React from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import styles from "../style";

export default function AddExercise() {
  return (
    <View style={styles.container}>
      <Text style={styles.mainHeading}>Add New Exercise</Text>
      <Text style={styles.subHeading}>Fill the following fields:</Text>

      <View style={styles.card}>
        <Text style={styles.content}>Enter Exercise Name:</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter name here"
        ></TextInput>

        <Text style={styles.content}>Enter Exercise Description:</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter description here"
        ></TextInput>
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Add Exercise</Text>
      </TouchableOpacity>
    </View>
  );
}
