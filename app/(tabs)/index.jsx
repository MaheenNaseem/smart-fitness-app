import React from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import styles from "../style";

export default function App() {
  const exercise_data = [
    { id: 1, title: "Pushups" },
    { id: 2, title: "Jumping Jacks" },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.mainHeading}>Smart Fitness App</Text>
      <Text style={styles.subHeading}>Daily Exercises</Text>
      <FlatList
        style={styles.list}
        data={exercise_data}
        renderItem={({ item }) => (
          <TouchableOpacity>
            <View style={styles.card}>
              <Text style={styles.listItem}>{item.title}</Text>
            </View>
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id.toString()}
      />
    </View>
  );
}
