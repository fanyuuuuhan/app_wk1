import { StyleSheet, Text, View } from "react-native";
import Header from "../Components/Header";
import Container from "../Components/Container";

export default function Page() {
  return (
    <View style={styles.container}>
      <Header/>
      <Container/>
      <Container/>
      <Container/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  subtitle: {
    fontSize: 36,
    color: "#38434D",
  },
  red:{
    fontSize: 72,
    fontWeight: "500",
    color: "red",
  },
});
