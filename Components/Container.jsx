import { Image, StyleSheet, Text, View } from "react-native";

export default function Container() {
    return (
        <View style={styles.list}>
            <Image source={require('../Picture/logo-react-native.png')} style={{ width: 100, height: 100 }} />
            <View style={{ flex: 1 }}>
                <Text style={styles.introText}>React Native是一個Meta研發的開放源碼的應用程式架構。
                    React Native基於React.js，目的是讓開發者可以利用JavaScript和React.js的宣告式編程模式開發出在多平台上運作的程式。
                    React Native也可以使用React.js相容的Node.js套件，比如Redux。</Text>
            </View>

        </View>


    )
}

const styles = StyleSheet.create({
    list: {
        width: 'auto',
        height: 50,
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        borderWidth: 1,
        borderColor: '#EFEFEF',
        borderRadius: 8,
        padding: 10,
        margin: 20
    },
    introText:{
        padding:10,
        fontSize: 12,
    }

})