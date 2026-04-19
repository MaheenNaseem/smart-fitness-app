import DetailsModal from "@/components/detail_modal";
import React, { useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import styles from "../style";

export default function App() {
  // whenever new data is detected the use state hook will update the excercise data
  const [exerciseData, setExerciseData] = useState([
    { id: 1, title: "Pushups" },
    { id: 2, title: "Jumping Jacks" },
  ]);

  const [selected, setSelected] = useState(null);
  const [visible, setVisible] = useState(false);

  const openModal = (item) => {
    setSelected(item);
    setVisible(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.mainHeading}>Smart Fitness App</Text>
      <Text style={styles.subHeading}>Daily Exercises</Text>
      <FlatList
        style={styles.list}
        data={exerciseData}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => openModal(item)}>
            <View style={styles.card}>
              <Text style={styles.listItem}>{item.title}</Text>
            </View>
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id.toString()}
      />

      <DetailsModal
        visible={visible}
        exercise={selected}
        onClose={() => setVisible(false)}
      />
    </View>
  );
}
