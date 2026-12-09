import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { BannerEstado } from "../Componentes/Comunes/BannerEstado";
import { HeaderApp } from "../Componentes/Comunes/HeaderApp";
import { IndicadorCarga } from "../Componentes/Comunes/IndicadorCarga";
import { MenuInferiorRol } from "../Componentes/Comunes/MenuInferiorRol";
import { ListaSolicitudesActualizacion } from "../Componentes/Operaciones/ListaSolicitudesActualizacion";

export const ActualizacionesPage = () => {
  return (
    <View style={styles.pantalla}>
      <HeaderApp />
      <BannerEstado />
      <IndicadorCarga />
      <ScrollView style={styles.contenido}>
        <ListaSolicitudesActualizacion />
      </ScrollView>
      <MenuInferiorRol />
    </View>
  );
};

const styles = StyleSheet.create({
  pantalla: { flex: 1 },
  contenido: { flex: 1 },
});