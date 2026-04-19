import React from "react";
import { Modal, Text, TouchableOpacity, View } from "react-native";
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
            <Text style={styles.modalHeading}>{exercise?.title}</Text>
          </View>
        </View>
      </View>
    </Modal>
  );
}
