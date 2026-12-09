import { ScrollView, View, Text, StyleSheet } from "react-native";

export default function OperacionesDashboard() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.titulo}>
        Módulo de Operaciones Inmobiliarias
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>
          Solicitudes
        </Text>

        <Text style={styles.cardDescripcion}>
          Gestión de solicitudes de clientes.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>
          Operaciones
        </Text>

        <Text style={styles.cardDescripcion}>
          Ventas y alquileres registrados.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>
          Contratos
        </Text>

        <Text style={styles.cardDescripcion}>
          Administración de contratos activos.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>
          Pagos
        </Text>

        <Text style={styles.cardDescripcion}>
          Seguimiento de pagos y vencimientos.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>
          Reportes
        </Text>

        <Text style={styles.cardDescripcion}>
          Ingresos, demanda y rendimiento.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },

  content: {
    padding: 20,
  },

  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#142D4E",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 14,
    marginBottom: 14,
    elevation: 2,
  },

  cardTitulo: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#142D4E",
  },

  cardDescripcion: {
    marginTop: 8,
    color: "#666",
  },
});