import React, { useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useExercises } from "../../context/exercise";
import styles from "../style";

export default function AddExercise() {
  const { addExercise } = useExercises();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  const handleAdd = () => {
    if (!title || !description) return;
    addExercise(title, description, image);
    Alert.alert("Added!", `"${title}" added successfully.`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.mainHeading}>Add New Exercise</Text>
      <Text style={styles.subHeading}>Fill the following fields:</Text>

      <View style={styles.card}>
        <Text style={styles.content}>Enter Exercise Name:</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter name here"
          value={title}
          onChangeText={setTitle}
        ></TextInput>

        <Text style={styles.content}>Enter Exercise Description:</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter description here"
          value={description}
          onChangeText={setDescription}
        ></TextInput>

        <Text style={styles.content}>Insert Picture:</Text>
        <TextInput
          style={styles.input}
          placeholder="Paste image url"
          value={image}
          onChangeText={setImage}
        ></TextInput>
      </View>

      <TouchableOpacity onPress={handleAdd} style={styles.button}>
        <Text style={styles.buttonText}>Add Exercise</Text>
      </TouchableOpacity>
    </View>
  );
}
