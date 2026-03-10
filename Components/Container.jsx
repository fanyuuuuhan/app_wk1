import { Image, StyleSheet, Text, View } from "react-native";

export default function Container() {
    return (
        <View style={styles.list}>
            <Image source={require('../Picture/logo-react-native.png')} style={{ width: 100, height: 100 }} />
            <Text>ABC</Text>
        </View>

    )
}

const styles = StyleSheet.create({
    list:{
        flex:1,
    }

})