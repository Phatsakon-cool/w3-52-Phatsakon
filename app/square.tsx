import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

export default function Square(){
    const [width, setWidth] = useState(0)  
    const [lenght, setLenght] = useState(0)
    const [area, setArea] = useState(0)
    return (
        <View style={styles.container}>
            <Text style={styles.mainTitle}>คำนวณพื้นที่สี่เหลี่ยม</Text>
            <TextInput 
                style={styles.textInput} 
                placeholder="กรอกความกว้าง"
                value={width.toString()}
                onChangeText={(w) => setWidth(Number(w))}
            />
            <TextInput style={styles.textInput} placeholder="กรอกความยาว"/>

            <Button title="คำนวณ"/>
        </View>
    )
}


const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor:"lightblue",
        justifyContent:"center",
        alignItems:"center",
        gap: 10
    },
    mainTitle:{
        fontSize:20,
        fontWeight:"700"
    },
    textInput:{
        borderWidth: 3,
        width: "80%",
    }
})