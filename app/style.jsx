import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingTop: 50,
  },
  mainHeading: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: "#fff",
    paddingVertical: 15,
    backgroundColor: "#e63946",
  },
  subHeading: {
    fontSize: 25,
    fontWeight: "600",
    paddingVertical: 15,
    paddingHorizontal: 20,
    color: "#333",
  },
  list: {
    width: "100%",
  },
  listItem: {
    fontSize: 18,
    color: "#000000",
    paddingVertical: 5,
    textAlign: "center",
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 12,
  },
});

export default styles;
