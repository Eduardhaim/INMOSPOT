import { View, Text, StyleSheet } from "react-native";

export default function ReportesDashboard() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Dashboard de Reportes
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>
          Ingresos Totales
        </Text>

        <Text style={styles.valor}>
          L. 3,250,000
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>
          Propiedades más demandadas
        </Text>

        <Text style={styles.descripcion}>
          Apartamentos urbanos
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>
          Rendimiento de agentes
        </Text>

        <Text style={styles.descripcion}>
          15 operaciones completadas
        </Text>
      </View>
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
    borderRadius: 12,
    padding: 18,
    marginBottom: 15,
    elevation: 2,
  },

  cardTitulo: {
    color: "#142D4E",
    fontSize: 16,
    fontWeight: "bold",
  },

  valor: {
    marginTop: 12,
    fontSize: 26,
    fontWeight: "bold",
    color: "#D9A441",
  },

  descripcion: {
    marginTop: 12,
    color: "#444",
    fontSize: 15,
  },
});