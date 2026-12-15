import { View, Text, Alert, Button, Image, ScrollView, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Producto } from '../Modelos/Producto'
import api from '../service/Api'

export default function ListaProductos() {

    const [productos, setProductos] = useState<Producto[]>([]);
    const [id, setId] = useState<number>(0)

    async function getProducto() {

        try {

            const response = await api.get('/productos')
            setProductos(response.data)

        } catch (error: any) {

            if (error.response?.status === 402) {
                setProductos([])
            }
            else {
                Alert.alert('Error al consultar productos')
            }
        }
    }

    async function eliminarProducto(id: number) {
        try {
            await api.delete(`/items/${id}`);
            getProducto();
            setId(0)
            Alert.alert('Producto eliminado correctamente');
        }
        catch (error) {
            Alert.alert('Error al eliminar producto');
        }
    }

    useEffect(() => {
        getProducto();
    }, [])

    return (
        <ScrollView style={styles.container}>

            <Text style={styles.title}>Lista de productos</Text>

            <Button title="Consultar productos" onPress={getProducto} />

            {
                productos.map((producto) => (
                    <View key={producto.id} style={styles.producto}>

                        <Text>Nombre: {producto.nombre}</Text>
                        <Text>Precio: {producto.precio}</Text>
                        <Text>Descripción: {producto.descripcion}</Text>

                        <Button
                            title="Ver"
                            color="green"
                            onPress={() => setId(producto.id)}
                        />

                        {
                            id === producto.id && (
                                <View>

                                    <Text>Estado: {producto.estado}</Text>
                                    <Text>Categoría: {producto.categoria}</Text>

                                    <Image
                                        source={{ uri: producto.url.trim() }}
                                        style={styles.imagen}
                                        onError={(error) => console.log(error.nativeEvent.error)}
                                    />

                                    <Button
                                        title="Eliminar"
                                        color="red"
                                        onPress={() => eliminarProducto(producto.id)}
                                    />

                                </View>
                            )
                        }

                    </View>
                ))
            }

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
    producto: {
        borderWidth: 1,
        padding: 10,
        margin: 5
    },
    imagen: {
        width: 150,
        height: 150
    }
})