import React, { useContext } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { NavegacionContext } from "../../Contextos/NavegacionContext";
import { Colores } from "../../Tema";

export const BannerEstado = () => {
  const { banner, limpiarBanner } = useContext(NavegacionContext);

  if (!banner) return null;

  const esError = banner.tipo === "error";
  const esExito = banner.tipo === "exito";

  const fondo = esError
    ? Colores.errorFondo
    : esExito
    ? Colores.exitoFondo
    : Colores.infoFondo;

  const colorTexto = esError
    ? Colores.errorTexto
    : esExito
    ? Colores.exitoTexto
    : Colores.navy;

  return (
    <View style={[styles.contenedor, { backgroundColor: fondo, borderColor: colorTexto }]}>
      <Text style={[styles.texto, { color: colorTexto }]}>{banner.texto}</Text>
      <TouchableOpacity onPress={limpiarBanner} style={styles.cerrar}>
        <Text style={[styles.textoCerrar, { color: colorTexto }]}>✕</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 12,
    marginTop: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    borderLeftWidth: 4,
    gap: 8,
  },
  texto: {
    flex: 1,
    fontSize: 13,
    fontWeight: "600",
  },
  cerrar: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  textoCerrar: {
    fontSize: 15,
    fontWeight: "700",
  },
});