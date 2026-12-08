import React, { useContext } from "react";
import { StyleSheet, Text, View } from "react-native";
import { NavegacionContext } from "../../Contextos/NavegacionContext";
import { Pantalla } from "../../Modelos/Navegacion";
import { Colores } from "../../Tema";

const mensajesVacios: Partial<Record<Pantalla, string>> = {
  clientes: "No hay clientes registrados todavía.",
  detalleCliente: "Este cliente no tiene propiedades asociadas.",
  propiedades: "No se encontraron propiedades con los criterios actuales.",
  detallePropiedad: "No hay fotografías registradas para esta propiedad.",
  favoritos: "Aún no tienes propiedades guardadas en favoritos.",
  solicitudes: "No hay solicitudes inmobiliarias para mostrar.",
  operaciones: "No hay operaciones registradas.",
  contratosPagos: "No hay contratos ni pagos registrados.",
  reportes: "No hay datos suficientes para generar reportes.",
  actualizaciones: "No hay solicitudes de actualización registradas.",
};

export const EstadoVacio = () => {
  const { pantallaActual } = useContext(NavegacionContext);
  const mensaje = mensajesVacios[pantallaActual] || "No hay registros disponibles.";

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Sin registros</Text>
      <Text style={styles.mensaje}>{mensaje}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: Colores.white,
    padding: 20,
    borderRadius: 14,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: Colores.skyBlue,
    alignItems: "center",
    marginVertical: 8,
    gap: 4,
  },
  titulo: {
    fontSize: 15,
    fontWeight: "700",
    color: Colores.navy,
  },
  mensaje: {
    fontSize: 13,
    color: Colores.textoSecundario,
    textAlign: "center",
  },
});