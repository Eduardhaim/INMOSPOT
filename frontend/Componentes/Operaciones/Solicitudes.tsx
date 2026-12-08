import { View, Text,StyleSheet } from 'react-native'
import React from 'react'

export default function Solicitudes() {
  return (
    <View style={styles.container}>
            <Text style={styles.titulo}>
                Solicitudes Inmobiliarias
            </Text>

            <Text style={styles.texto}>
                Gestión de solicitudes de clientes.
            </Text>
        </View>
  )
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
    },
    titulo: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 10,
    },
    texto: {
        fontSize: 16,
    },
});