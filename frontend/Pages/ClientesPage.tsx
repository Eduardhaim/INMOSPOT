
import React, { useRef } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { FormularioCliente } from "../Componentes/Clientes/FormularioCliente";
import { ListaClientes } from "../Componentes/Clientes/ListaClientes";
import { BannerEstado } from "../Componentes/Comunes/BannerEstado";
import { HeaderApp } from "../Componentes/Comunes/HeaderApp";
import { IndicadorCarga } from "../Componentes/Comunes/IndicadorCarga";
import { MenuInferiorRol } from "../Componentes/Comunes/MenuInferiorRol";

export const ClientesPage = () => {
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);

  const subirAlFormulario = () => {
    scrollRef.current?.scrollTo({
      y: 0,
      animated: true,
    });
  };

  return (
    <View style={styles.pantalla}>
      <HeaderApp />
      <BannerEstado />
      <IndicadorCarga />

      <ScrollView ref={scrollRef} style={styles.contenido}>
        <FormularioCliente />
        <ListaClientes onEditar={subirAlFormulario} />
      </ScrollView>

      <MenuInferiorRol />
    </View>
  );
};

const styles = StyleSheet.create({
  pantalla: { flex: 1 },
  contenido: { flex: 1 },
});
