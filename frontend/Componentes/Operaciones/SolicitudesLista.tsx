import { useContext, useEffect } from "react";
import {
  View, Text, StyleSheet, FlatList} from "react-native";

import { OperacionesContext }
  from "../../Contexts/OperacionesContext";

export default function SolicitudesLista() {

  const operacionesContext =
    useContext(OperacionesContext);

  useEffect(() => {
    operacionesContext?.cargarSolicitudes();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Solicitudes
      </Text>

      <FlatList
        data={operacionesContext?.solicitudes ?? []}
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
        ListEmptyComponent={
          <Text style={styles.vacio}>
            No hay solicitudes registradas.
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

  mensaje: {
    fontSize: 16,
    color: "#142D4E",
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