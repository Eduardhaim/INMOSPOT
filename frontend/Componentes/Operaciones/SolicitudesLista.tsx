import { View, Text, StyleSheet, FlatList } from "react-native";

const solicitudesPrueba = [
  {
    id: 1,
    mensaje: "Interesado en la propiedad",
    estado: "pendiente",
  },
  {
    id: 2,
    mensaje: "Solicito más información",
    estado: "aceptada",
  },
  {
    id: 3,
    mensaje: "Consulta sobre alquiler",
    estado: "rechazada",
  },
];

export default function SolicitudesLista() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Solicitudes
      </Text>

      <FlatList
        data={solicitudesPrueba}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.mensaje}>
              {item.mensaje}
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

  mensaje: {
    fontSize: 16,
    color: "#142D4E",
  },

  estado: {
    marginTop: 8,
    color: "#D9A441",
    fontWeight: "bold",
  },
});