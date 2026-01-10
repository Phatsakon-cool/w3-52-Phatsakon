import { useRouter } from "expo-router";
import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View, Image, TouchableOpacity } from "react-native";

export default function Rankine(){
    const [rank, setRank] = useState(0)  
    const [cel, setCel] = useState(0)

    function calRank(){
        let result = 5/9 * (rank - 491.67)
        setCel(parseFloat((result.toFixed(3))))
    }

    const router = useRouter()

    return (
        <View style={styles.container}>

            <Image source={{uri : "https://media1.tenor.com/m/QKb-iziR6eMAAAAd/emoji-meme.gif"}} style={styles.Image}/>
            <Text style={styles.mainTitle}>คำนวณแรงคินเป็นเซลเซียส</Text>

            <Text>แรงคิน คือ {rank} °Ra, แปรงเป็นเซลเซียสเท่ากับ {cel} °C</Text>
            <TextInput 
                style={styles.textInput} 
                placeholder="กรอกแรงคิน"
                value={rank.toString()}
                onChangeText={(w) => setRank(Number(w))}
            />

                <TouchableOpacity style={styles.Button} onPress={() => calRank()}>
                    <Text style={{color:"white", fontWeight:"600", fontSize:20}}>คำนวณ</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.Button} onPress={() => router.navigate('/')}>
                    <Text style={{color:"white", fontWeight:"600", fontSize:20}}>กลับหน้าแรก</Text>
                </TouchableOpacity>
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
    },
    Image:{
        width:200,
        height:300
    },
    Button:{
        marginBottom:20,
        marginTop:20,
        padding:10,
        paddingVertical:15,
        backgroundColor:"green",
        borderColor:"white",
        borderWidth:3,
        paddingLeft:50,
        paddingRight:50
    }
})