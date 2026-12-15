import { View, Text } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Formulario from './Formulario';
import ListaProductos from './ListaProductos';
import { NavigationContainer } from '@react-navigation/native';

export default function NavegacionComponents() {

    const tab = createBottomTabNavigator();

    return (

        <NavigationContainer>
            <tab.Navigator>

                <tab.Screen name="Formulario" component={Formulario} />

                <tab.Screen name="Detalle Items" component={ListaProductos} />

            </tab.Navigator>
        </NavigationContainer>

    )
}