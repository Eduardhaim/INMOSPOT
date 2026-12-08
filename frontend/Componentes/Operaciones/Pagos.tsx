import { View, Text, StyleSheet } from "react-native";

export default function Pagos() {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>
                Pagos
            </Text>

            <Text style={styles.texto}>
                Seguimiento y control de pagos.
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