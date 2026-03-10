import {StyleSheet, Text, View } from "react-native";

export default function Header(){
    return(
        <View style={styles.header}>
            <Text style={styles.title}>111219045 范羽涵</Text>
         </View>
    )
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#f5f5f5",
    padding:20,
    maxWidth:"auto",
    borderBottomColor: "#e0e0e0",
    borderBottomWidth:2
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
  },

});