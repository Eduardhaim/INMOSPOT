import { View, Text, StyleSheet, FlatList } from "react-native";

const contratosPrueba = [
  {
    id: 1,
    fechaInicio: "2026-12-01",
    fechaFin: "2027-12-01",
    estado: "vigente",
  },
  {
    id: 2,
    fechaInicio: "2026-10-15",
    fechaFin: "2027-10-15",
    estado: "vigente",
  },
  {
    id: 3,
    fechaInicio: "2025-01-01",
    fechaFin: "2026-01-01",
    estado: "finalizado",
  },
];

export default function ContratosLista() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Contratos
      </Text>

      <FlatList
        data={contratosPrueba}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.idContrato}>
              Contrato #{item.id}
            </Text>

            <Text style={styles.fecha}>
              Inicio: {item.fechaInicio}
            </Text>

            <Text style={styles.fecha}>
              Fin: {item.fechaFin}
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

  idContrato: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#142D4E",
  },

  fecha: {
    marginTop: 6,
    color: "#444",
    fontSize: 14,
  },

  estado: {
    marginTop: 8,
    color: "#D9A441",
    fontWeight: "bold",
  },
});