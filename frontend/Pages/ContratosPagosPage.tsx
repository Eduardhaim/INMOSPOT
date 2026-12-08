import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { BannerEstado } from "../Componentes/Comunes/BannerEstado";
import { HeaderApp } from "../Componentes/Comunes/HeaderApp";
import { IndicadorCarga } from "../Componentes/Comunes/IndicadorCarga";
import { MenuInferiorRol } from "../Componentes/Comunes/MenuInferiorRol";
import { FormularioContrato } from "../Componentes/Operaciones/FormularioContrato";
import { FormularioPago } from "../Componentes/Operaciones/FormularioPago";
import { ListaContratos } from "../Componentes/Operaciones/ListaContratos";
import { ListaPagos } from "../Componentes/Operaciones/ListaPagos";

export const ContratosPagosPage = () => {
  return (
    <View style={styles.pantalla}>
      <HeaderApp />
      <BannerEstado />
      <IndicadorCarga />
      <ScrollView style={styles.contenido}>
        <FormularioContrato />
        <ListaContratos />
        <FormularioPago />
        <ListaPagos />
      </ScrollView>
      <MenuInferiorRol />
    </View>
  );
};

const styles = StyleSheet.create({
  pantalla: { flex: 1 },
  contenido: { flex: 1 },
});