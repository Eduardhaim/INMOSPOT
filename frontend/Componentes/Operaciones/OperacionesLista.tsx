import { View, Text, StyleSheet, FlatList } from "react-native";

const operacionesPrueba = [
  {
    id: 1,
    tipo: "Venta",
    monto: 2500000,
    estado: "finalizada",
  },
  {
    id: 2,
    tipo: "Alquiler",
    monto: 12000,
    estado: "pendiente",
  },
  {
    id: 3,
    tipo: "Venta",
    monto: 1800000,
    estado: "cancelada",
  },
];

export default function OperacionesLista() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Operaciones Inmobiliarias
      </Text>

      <FlatList
        data={operacionesPrueba}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.tipo}>
              {item.tipo}
            </Text>

            <Text style={styles.monto}>
              L. {item.monto.toLocaleString()}
            </Text>

            <Text style={styles.estado}>
              Estado: {item.estado}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#F5F7FA",
  },

  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#142D4E",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },

  tipo: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#142D4E",
  },

  monto: {
    marginTop: 8,
    fontSize: 16,
    color: "#444",
  },

  estado: {
    marginTop: 8,
    color: "#D9A441",
    fontWeight: "bold",
  },
});