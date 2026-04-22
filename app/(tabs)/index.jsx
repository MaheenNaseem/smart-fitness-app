import DetailsModal from "@/components/detail_modal";
import React, { useEffect, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { useExercises } from "../../context/exercise";
import styles from "../style";

export default function App() {
  const { exercises, toggleCompleted } = useExercises();

  const [quote, setQuote] = useState({});

  useEffect(() => {
    fetch("https://quoteslate.vercel.app/api/quotes/random?tags=motivation")
      .then((res) => res.json())
      .then((data) => {
        // data = { id, quote, author }
        setQuote(data);
      })
      .catch((err) => {
        console.log("Quote error:", err);
        // fallback quote in useState stays if this fails
      });
  }, []);

  const [selected, setSelected] = useState(null);
  const [visible, setVisible] = useState(false);

  const openModal = (item) => {
    setSelected(item);
    setVisible(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.mainHeading}>Smart Fitness App</Text>

      {/* Shows daily motivation quote */}
      <Text style={styles.subHeading}>Daily Motivation</Text>
      <View style={styles.card}>
        <Text style={styles.quoteText}>"{quote?.quote}"</Text>
        <Text style={styles.content}>— {quote?.author}</Text>
      </View>

      {/* Shows daily exercises  */}
      <Text style={styles.subHeading}>Daily Exercises</Text>
      <FlatList
        style={styles.list}
        data={exercises}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <TouchableOpacity
              onPress={() => openModal(item)}
              style={{ flex: 1 }}
            >
              <Text style={styles.listItem}>{item.title}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => toggleCompleted(item.id)}
              style={{
                width: 20,
                height: 20,
                borderRadius: 4,
                backgroundColor: item.completed ? "red" : "#ccc",
              }}
            />
          </View>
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
