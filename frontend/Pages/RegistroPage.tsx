import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { FormularioRegistro } from "../Componentes/Auth/FormularioRegistro";
import { BannerEstado } from "../Componentes/Comunes/BannerEstado";
import { HeaderApp } from "../Componentes/Comunes/HeaderApp";
import { IndicadorCarga } from "../Componentes/Comunes/IndicadorCarga";

export const RegistroPage = () => {
  return (
    <View style={styles.pantalla}>
      <HeaderApp />
      <BannerEstado />
      <IndicadorCarga />
      <ScrollView contentContainerStyle={styles.contenido}>
        <FormularioRegistro />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  pantalla: { flex: 1 },
  contenido: { flexGrow: 1 },
});