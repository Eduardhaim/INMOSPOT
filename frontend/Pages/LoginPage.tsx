import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { FormularioLogin } from "../Componentes/Auth/FormularioLogin";
import { BannerEstado } from "../Componentes/Comunes/BannerEstado";
import { HeaderApp } from "../Componentes/Comunes/HeaderApp";
import { IndicadorCarga } from "../Componentes/Comunes/IndicadorCarga";

export const LoginPage = () => {
  return (
    <View style={styles.pantalla}>
      <HeaderApp />
      <BannerEstado />
      <IndicadorCarga />
      <ScrollView contentContainerStyle={styles.contenido}>
        <FormularioLogin />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  pantalla: { flex: 1 },
  contenido: { flexGrow: 1, justifyContent: "center" },
});