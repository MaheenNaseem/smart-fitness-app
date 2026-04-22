import { StatusBar, StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingTop: StatusBar.currentHeight,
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
    alignItems: "center",
  },
  input: {
    marginVertical: 8,
    marginHorizontal: 16,
    borderWidth: 1,
    borderRadius: 12,
    padding: 20,
    textAlign: "center",
  },
  content: {
    fontSize: 18,
    color: "#000000",
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  button: {
    backgroundColor: "#e63946",
    padding: 15,
    marginHorizontal: "20%",
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
    height: 50,
  },
  buttonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "bold",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContent: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: "70%",
  },
  modalHeading: {
    fontSize: 22,
    fontWeight: "bold",
  },
  modalText: {
    marginBottom: 10,
    fontSize: 16,
    textAlign: "left",
  },
  modalCross: {
    textAlign: "right",
    fontSize: 22,
  },
  quoteText: {
    fontSize: 16,
    fontStyle: "italic",
    textAlign: "center",
  },

  quoteAuthor: {
    textAlign: "right",
    marginTop: 5,
    fontWeight: "600",
  },

  toggleButtonStyle: {
    width: 20,
    height: 20,
    borderRadius: 4,
  },
});

export default styles;
