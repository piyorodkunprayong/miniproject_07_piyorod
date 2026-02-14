import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage"

type Book = {
    id: string
    name: string
    price: string
}

export default function Home() {

    const [allBook, setAllBook] = useState<Book[]>([])

    useEffect(() => {
        loadBook()
    }, [allBook])

    async function loadBook() {
        const data = await AsyncStorage.getItem("book")
        if (data !== null) {
            setAllBook(JSON.parse(data))
        }
    }

    async function removeBook(id:string) {
        const newBook = allBook.filter((_, i) => _.id != id)
        await AsyncStorage.setItem("book", JSON.stringify(newBook))
        setAllBook(newBook)
    }

    return (
        <View style={styles.container}  >
            <FlatList
                data={allBook}
                keyExtractor={(item)=> item.id.toString()}
                contentContainerStyle={styles.list}
                renderItem={({item})=>(
                    <View style={styles.card}>
                        <Text style={styles.id}>รหัส : {item.id}</Text>
                        <Text style={styles.name}>รุ่น : {item.name}</Text>
                        <Text style={styles.price}>ราคา : {item.price}</Text>
                    </View>
                )}
            />
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#C3110C',
  },
  list: {
    padding: 16,
  },
  card: {
    backgroundColor: 'lightgrey',
    padding: 20,
    marginBottom: 15,
    borderRadius: 12,
    elevation: 5, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,

    // 🔥 จัดให้อยู่ตรงกลาง
    justifyContent: 'center',
    alignItems: 'center',
  },
  id: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  name: {
    fontSize: 18,
    marginBottom: 5,
  },
  price: {
    fontSize: 16,
    color: '#2e7d32',
    fontWeight: 'bold',
  },
});