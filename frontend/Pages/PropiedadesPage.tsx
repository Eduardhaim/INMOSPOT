import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { BannerEstado } from "../Componentes/Comunes/BannerEstado";
import { HeaderApp } from "../Componentes/Comunes/HeaderApp";
import { IndicadorCarga } from "../Componentes/Comunes/IndicadorCarga";
import { MenuInferiorRol } from "../Componentes/Comunes/MenuInferiorRol";
import { BarraFiltrosPropiedades } from "../Componentes/Propiedades/BarraFiltrosPropiedades";
import { ListaPropiedades } from "../Componentes/Propiedades/ListaPropiedades";

export const PropiedadesPage = () => {
  return (
    <View style={styles.pantalla}>
      <HeaderApp />
      <BannerEstado />
      <IndicadorCarga />
      <ScrollView style={styles.contenido}>
        <BarraFiltrosPropiedades />
        <ListaPropiedades />
      </ScrollView>
      <MenuInferiorRol />
    </View>
  );
};

const styles = StyleSheet.create({
  pantalla: { flex: 1 },
  contenido: { flex: 1 },
});