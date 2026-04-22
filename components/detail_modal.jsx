import React from "react";
import { Image, Modal, Text, TouchableOpacity, View } from "react-native";
import styles from "../app/style";

export default function DetailsModal({ visible, onClose, exercise }) {
  return (
    <Modal visible={visible} transparent={true} animationType="slide">
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.modalCross}>✕</Text>
            </TouchableOpacity>
            <Image
              source={{ uri: exercise?.image }}
              style={{
                width: "100%",
                height: 200,
                borderRadius: 10,
                marginVertical: 10,
              }}
            />
            <Text style={styles.modalHeading}>{exercise?.title}</Text>
            <Text style={styles.content}>{exercise?.description}</Text>
          </View>
        </View>
      </View>
    </Modal>
  );
}
