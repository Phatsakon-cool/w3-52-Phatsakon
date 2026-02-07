import { StyleSheet, Text, TextInput, View, Image, TouchableOpacity} from "react-native";
import { useRouter } from "expo-router";
export default function im(){
    const router = useRouter ()
    return (
        <View style={styles.container}>
            <Image source={{uri : "https://media1.tenor.com/m/Qfz661n_2SAAAAAd/yellow-emoji-funny.gif"}} style={styles.Image}/>
            <Image source={{uri : "https://media1.tenor.com/m/Qfz661n_2SAAAAAd/yellow-emoji-funny.gif"}} style={styles.Image}/>
            <Image source={{uri : "https://media1.tenor.com/m/Qfz661n_2SAAAAAd/yellow-emoji-funny.gif"}} style={styles.Image}/>
            <Image source={{uri : "https://media1.tenor.com/m/Qfz661n_2SAAAAAd/yellow-emoji-funny.gif"}} style={styles.Image}/>
            <Image source={{uri : "https://media1.tenor.com/m/Qfz661n_2SAAAAAd/yellow-emoji-funny.gif"}} style={styles.Image}/>
            <Image source={{uri : "https://media1.tenor.com/m/Qfz661n_2SAAAAAd/yellow-emoji-funny.gif"}} style={styles.Image}/>
            <Image source={{uri : "https://media1.tenor.com/m/Qfz661n_2SAAAAAd/yellow-emoji-funny.gif"}} style={styles.Image}/>
            
            <TouchableOpacity style={styles.Button} onPress={() => router.navigate('/')}>
                <Text style={{color:"black", fontWeight:"600", fontSize:20}}>กลับหน้าแรก</Text>
            </TouchableOpacity>
        </View>
        

        
    )
}
    const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor:"red",
        justifyContent:"center",
        alignItems:"center",
        gap: 10,
        flexWrap:"wrap"
    },
    mainTitle:{
        fontSize:20,
        fontWeight:"700"
    },
    textInput:{
        borderWidth: 3,
        width: "80%",
        marginTop:10,
        marginBottom:10
        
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
        backgroundColor:"red",
        borderColor:"black",
        borderWidth:3,
        paddingLeft:50,
        paddingRight:50
    },
    BoxT:{
        marginTop:20,
        marginBottom:20,
        justifyContent:"center",
        alignItems:"center",
        textAlign:"center",
        fontSize:20,
        fontWeight:"600",
        borderRadius:20,
        borderWidth:2,
        width:"80%",
        padding:20,
        backgroundColor:"white"
    }
    })