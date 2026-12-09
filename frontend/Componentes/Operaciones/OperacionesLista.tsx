import { useContext } from "react";
import {View, Text, StyleSheet, FlatList} from "react-native";

import { OperacionesContext }
  from "../../Contexts/OperacionesContext";

export default function OperacionesLista() {

  const operacionesContext =
    useContext(OperacionesContext);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Operaciones Inmobiliarias
      </Text>

      <FlatList
        data={operacionesContext?.operaciones ?? []}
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
        ListEmptyComponent={
          <Text style={styles.vacio}>
            No hay operaciones registradas.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#F5F7FA",
    flex: 1,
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
    color: "#444",
    fontSize: 16,
  },

  estado: {
    marginTop: 8,
    color: "#D9A441",
    fontWeight: "bold",
  },

  vacio: {
    textAlign: "center",
    color: "#666",
    marginTop: 20,
  },
});
