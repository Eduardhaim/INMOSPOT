import { View, Text, StyleSheet } from "react-native";

export default function Contratos() {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>
                Contratos
            </Text>

            <Text style={styles.texto}>
                Administración de contratos.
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