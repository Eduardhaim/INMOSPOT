import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { BannerEstado } from "../Componentes/Comunes/BannerEstado";
import { HeaderApp } from "../Componentes/Comunes/HeaderApp";
import { IndicadorCarga } from "../Componentes/Comunes/IndicadorCarga";
import { MenuInferiorRol } from "../Componentes/Comunes/MenuInferiorRol";
import { PanelReportes } from "../Componentes/Operaciones/PanelReportes";

export const ReportesPage = () => {
  return (
    <View style={styles.pantalla}>
      <HeaderApp />
      <BannerEstado />
      <IndicadorCarga />
      <ScrollView style={styles.contenido}>
        <PanelReportes />
      </ScrollView>
      <MenuInferiorRol />
    </View>
  );
};

const styles = StyleSheet.create({
  pantalla: { flex: 1 },
  contenido: { flex: 1 },
});