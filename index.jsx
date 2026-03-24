import { useState } from 'react';
import { FlatList, ScrollView, StyleSheet, View } from "react-native";
import { Formulario } from "../components/Formulario";
import { Item } from "../components/Item";


export default function App() {
    const [lista, setLista] = useState([
        {
            nome: "Raescla Ribeiro",
            email: "raescla@gmail.com",
            telefone: "(92)99999-9999"
        },

        {
            nome: "Marcus",
            email: "marcus@gmail.com",
            telefone: "(92)99999-9999"
        },

        {
            nome: "Matheus",
            email: "matheus@gmail.com",
            telefone: "(92)99999-9999"
        },

    ]);

    return (
        <View style={{ flex: 1 }}>
            <ScrollView>
                <Formulario lista={lista} setLista={setLista} />
                {/* {lista.map((item, indice) => (
                    <Item
                        key={indice + item.nome}
                        nome={item.nome}
                        email={item.email}
                        telefone={item.telefone}
                    />
                ))} */}
            </ScrollView>

            <FlatList
                data={lista}
                keyExtractor={(item, index) => index + item.nome}
                renderItem={({ item, index }) => (
                    <Item
                        key={index + item.nome}
                        nome={item.nome}
                        email={item.email}
                        telefone={item.telefone}
                    />
                )}
                horizontal={true}
            />
        </View>
    );
}

const style = StyleSheet.create({
    container: {
        flex: 1,
    }
});
