import { View, Text, Alert, TextInput, Button, StyleSheet, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { Producto } from '../Modelos/Producto'
import api from '../service/Api'
import { useNavigation } from '@react-navigation/native'

export default function Formulario() {

    const [nombre, setNombre] = useState<string>('')
    const [descripcion, setDescripcion] = useState<string>('')
    const [precio, setPrecio] = useState<number>(0)

    const [estado, setEstado] = useState<string>('Disponible')

    const [categoria, setCategoria] = useState<string>('Otros')

    const [url, setUrl] = useState<string>('')

    const navigation = useNavigation<any>()

    async function guardarProducto() {
        try{

            const nuevoProducto: Producto = {
                id: 0,
                nombre: nombre,
                descripcion: descripcion,
                precio: precio,
                estado: estado,
                categoria: categoria,
                url: url
            }

            const response = await api.post('/productos', nuevoProducto)
            Alert.alert('Producto guardado correctamente')

        }
        catch(error){
            Alert.alert('Error al guardar producto')
        }
    }

    return (
        <ScrollView style={styles.container}>

            <Text style={styles.title}>Registro de productos</Text>

            <Text>Nombre</Text>

            <TextInput
                style={styles.campo}
                placeholder="Nombre"
                value={nombre}
                onChangeText={setNombre}
            />

            <Text>Descripción</Text>

            <TextInput
                style={styles.campo}
                placeholder="Descripción"
                value={descripcion}
                onChangeText={setDescripcion}
            />

            <Text>Estado: {estado}</Text>

            <View style={styles.fila}>

                <Button
                    title="Disponible"
                    onPress={() => setEstado('Disponible')}
                />

                <Button
                    title="No disponible"
                    onPress={() => setEstado('No disponible')}
                />

            </View>

            <Text>Categoría: {categoria}</Text>

            <View style={styles.fila}>

                <Button
                    title="Tecnología"
                    onPress={() => setCategoria('Tecnología')}
                />

                <Button
                    title="Alimentos"
                    onPress={() => setCategoria('Alimentos')}
                />

                <Button
                    title="Otros"
                    onPress={() => setCategoria('Otros')}
                />

            </View>

            <Text>Precio</Text>

            <TextInput
                style={styles.campo}
                placeholder="Precio"
                keyboardType="numeric"
                value={precio.toString()}
                onChangeText={(text) => setPrecio(parseInt(text) || 0)}
            />

            <Text>URL de fotografía</Text>

            <TextInput
                style={styles.campo}
                placeholder="URL"
                value={url}
                onChangeText={setUrl}
            />

            <View style={styles.boton}>
                <Button
                    title="Guardar"
                    color="blue"
                    onPress={guardarProducto}
                />
            </View>

            <Button
                title="Detalle Items"
                color="green"
                onPress={() => navigation.navigate('Detalle Items')}
            />

        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        margin: 5
    },
    campo: {
        borderWidth: 1,
        padding: 10,
        marginBottom: 10
    },
    fila: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10
    },
    boton: {
        marginBottom: 10
    }
})