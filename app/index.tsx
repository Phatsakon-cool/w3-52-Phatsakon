import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
export default function App(){

    const router = useRouter()
    return (
        <View style={styles.container}>
            <Text style={styles.mainTitle}>หน้าแรก</Text>
            <Image source={{uri : "data:image/jpeg;base64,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"}} style={styles.Image}/>
            
            <Text style={styles.Box}>Thank you for using this website.</Text>

            <Text style={styles.Box}>Navigation</Text>

            <TouchableOpacity style={styles.Button} onPress={() => router.navigate('/square')}>
                <Text style={{color:"white", fontWeight:"600"}}>To Page 2 (Square Calculation)</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.Button} onPress={() => router.navigate('/rankine')}>
                <Text style={{color:"white", fontWeight:"600"}}>To Page 3 (Rankine to Celcius Calculation)</Text>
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
        width:"100%",
        height:"100%"
    },
    mainTitle:{
        fontSize:20,
        fontWeight:"700"
    },
    Image:{
        width:200,
        height:200,
        marginTop:20,
        borderWidth:2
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
        borderWidth:3
    }
})