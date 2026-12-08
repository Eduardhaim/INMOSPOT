import { View, Text, StyleSheet } from "react-native";

export default function Operaciones() {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>
                Operaciones
            </Text>

            <Text style={styles.texto}>
                Gestión de ventas y alquileres.
            </Text>
        </View>
    );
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