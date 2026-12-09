import { View, Text, StyleSheet, FlatList } from "react-native";

const pagosPrueba = [
  {
    id: 1,
    monto: 12000,
    fechaVencimiento: "2026-12-30",
    estado: "pendiente",
  },
  {
    id: 2,
    monto: 12000,
    fechaVencimiento: "2026-11-30",
    estado: "pagado",
  },
  {
    id: 3,
    monto: 8500,
    fechaVencimiento: "2026-10-30",
    estado: "vencido",
  },
];

export default function PagosLista() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Pagos
      </Text>

      <FlatList
        data={pagosPrueba}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.idPago}>
              Pago #{item.id}
            </Text>

            <Text style={styles.monto}>
              L. {item.monto.toLocaleString()}
            </Text>

            <Text style={styles.fecha}>
              Vence: {item.fechaVencimiento}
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

  idPago: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#142D4E",
  },

  monto: {
    marginTop: 8,
    fontSize: 16,
    color: "#444",
  },

  fecha: {
    marginTop: 6,
    color: "#666",
  },

  estado: {
    marginTop: 8,
    color: "#D9A441",
    fontWeight: "bold",
  },
});