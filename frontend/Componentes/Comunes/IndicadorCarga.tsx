import React, { useContext } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { AuthContext } from "../../Contextos/AuthContext";
import { ClientesContext } from "../../Contextos/ClientesContext";
import { OperacionesContext } from "../../Contextos/OperacionesContext";
import { PropiedadesContext } from "../../Contextos/PropiedadesContext";
import { Colores } from "../../Tema";

export const IndicadorCarga = () => {
  const { cargando: cargandoAuth } = useContext(AuthContext);
  const { cargando: cargandoClientes } = useContext(ClientesContext);
  const { cargando: cargandoPropiedades } = useContext(PropiedadesContext);
  const { cargando: cargandoOperaciones } = useContext(OperacionesContext);

  const estaCargando =
    cargandoAuth || cargandoClientes || cargandoPropiedades || cargandoOperaciones;

  if (!estaCargando) return null;

  return (
    <View style={styles.contenedor}>
      <ActivityIndicator size="small" color={Colores.teal} />
      <Text style={styles.texto}>Sincronizando con INMOSPOT...</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colores.infoFondo,
    paddingVertical: 8,
    marginHorizontal: 12,
    marginTop: 8,
    borderRadius: 8,
    gap: 8,
  },
  texto: {
    color: Colores.navy,
    fontSize: 12,
    fontWeight: "600",
  },
});