import { useRouter } from "expo-router";
import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View, Image, TouchableOpacity} from "react-native";

export default function Square(){
    const [width, setWidth] = useState(0)  
    const [lenght, setLenght] = useState(0)
    const [area, setArea] = useState(0)

    function calSquare(){
        let result = width * lenght
        setArea(result)
    }

    const router = useRouter ()
    return (
        <View style={styles.container}>
            <Text style={styles.Box}>Let's calculate🤑</Text>

            <Image source={{uri : "https://media1.tenor.com/m/Qfz661n_2SAAAAAd/yellow-emoji-funny.gif"}} style={styles.Image}/>
            <Text style={styles.mainTitle}>คำนวณพื้นที่สี่เหลี่ยม</Text>

            <Text>กว้าง {width} ซม. ยาว {lenght} ซม. พื้นที่คือ {area} ตร.ซม.</Text>
            <TextInput 
                style={styles.textInput} 
                placeholder="กรอกความกว้าง"
                value={width.toString()}
                onChangeText={(w) => setWidth(Number(w))}
            />

            <TextInput
                value={lenght.toString()}
                onChangeText={(l) => setLenght(Number(l))}
                style={styles.textInput}
                placeholder="กรอกความสูง"
            />
            <TouchableOpacity style={styles.Button}>
                <Text style={{color:"white", fontWeight:"600", fontSize:20}} onPress={() => calSquare()}>คำนวณ</Text>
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
        backgroundColor:"lightgray",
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
        height:200
    },
    Box:{
        marginTop:20,
        marginBottom:20,
        justifyContent:"center",
        alignItems:"center",
        textAlign:"center",
        fontSize:20,
        fontWeight:"600",
        borderColor:"black",
        borderWidth:2,
        width:"48%"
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