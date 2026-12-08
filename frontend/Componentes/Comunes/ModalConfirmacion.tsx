import React, { useContext } from "react";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { NavegacionContext } from "../../Contextos/NavegacionContext";
import { Colores, EstilosGlobales } from "../../Tema";

export const ModalConfirmacion = () => {
  const { modalConfirmacion, cerrarConfirmacion, confirmarAccion } =
    useContext(NavegacionContext);

  return (
    <Modal visible={modalConfirmacion.visible} transparent animationType="fade">
      <View style={styles.fondo}>
        <View style={styles.caja}>
          <Text style={styles.titulo}>{modalConfirmacion.titulo}</Text>
          <Text style={styles.mensaje}>{modalConfirmacion.mensaje}</Text>
          <View style={styles.acciones}>
            <TouchableOpacity
              style={[EstilosGlobales.botonSuave, styles.boton]}
              onPress={cerrarConfirmacion}
            >
              <Text style={EstilosGlobales.textoBotonSuave}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[EstilosGlobales.botonPrimario, styles.boton]}
              onPress={confirmarAccion}
            >
              <Text style={EstilosGlobales.textoBotonPrimario}>
                {modalConfirmacion.textoConfirmar}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  fondo: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "rgba(47, 65, 86, 0.55)",
  },
  caja: {
    backgroundColor: Colores.white,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colores.skyBlue,
    gap: 12,
  },
  titulo: {
    fontSize: 17,
    fontWeight: "700",
    color: Colores.navy,
  },
  mensaje: {
    fontSize: 14,
    color: Colores.textoSecundario,
    lineHeight: 20,
  },
  acciones: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 6,
  },
  boton: {
    minWidth: 100,
  },
});