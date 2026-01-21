import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View , FlatList} from 'react-native';

export default function Fruit() {
    const [fruit, setFruit] = useState("")
    const [allFruit, setAllFruit] = useState<string[]>([])

    useEffect(() => {
        loadFruit
    }, [])

    async function addFruit() {
        if (!fruit) return

        const newFruit = [...allFruit, fruit]
        setAllFruit(newFruit)
        await AsyncStorage.setItem('allFruit', JSON.stringify(newFruit))
        setFruit('')
    }

    async function loadFruit() {
        const data = await AsyncStorage.getItem('allFruit')
        setAllFruit(data ? JSON.parse(data) : [])
    }

    async function clearFruit() {
        await AsyncStorage.removeItem('allFruit')
        setAllFruit([])
    }
    //  ['banana' , 'coconut'] -> Array
    //  ในตัวแอป คือ  JSON
    async function removeFruit(index: number) {
        const newFruit = allFruit.filter((_, i) => i != index)
        setAllFruit(newFruit)
        await AsyncStorage.setItem('allFruit', JSON.stringify(newFruit))
    }
    return (
        <View style={{ backgroundColor : "lime"}}>
            <View style={{
                flexDirection: "row",
                marginTop: 20,
                alignItems : 'center'
            }}>
                <TextInput
                    style={styles.input}
                    value={fruit}
                    placeholder='กรอกชื่อผลไม้'
                    onChangeText={setFruit}
                    
                />
                <TouchableOpacity style={{
                    backgroundColor: "pink",
                    padding: 10,
                    margin: 5,
                    borderRadius : 10
                }} onPress={addFruit}>
                    <Text style={{ textAlign: "center" }}>Add</Text>
                </TouchableOpacity>
            </View>
            <TouchableOpacity onPress={clearFruit}>
                <Text style={{ 
                    textAlign: "center" ,
                    margin : 10,
                }} >Clear</Text>
            </TouchableOpacity>

            <FlatList
                data={allFruit}
                keyExtractor={(_, index) => index.toString()}
                renderItem={({ item, index }) => (
                    <View style={{
                        flexDirection: 'row',
                        backgroundColor: 'skyblue',
                        padding: 15,
                        gap: 10,
                        justifyContent : 'center',
                    }}>
                        <Text>
                            {index} - {item}
                        </Text>

                        <TouchableOpacity style={{
                            backgroundColor : 'red',
                            padding : 5,
                        }} onPress={() => removeFruit(index)}>
                            <Text style={{color : 'white'}}>Remove</Text>
                        </TouchableOpacity>
                    </View>
                )}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    input: {
        flex : 1,
        borderWidth: 1,
        width: "80%",
        borderRadius : 20,
        marginLeft : 10
    },
    textTitle: {
        fontSize: 18,
        fontWeight: "700",
    },
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 10
    }
});