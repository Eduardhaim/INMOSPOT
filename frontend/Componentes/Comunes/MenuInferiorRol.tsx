import React, { useContext } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { AuthContext } from "../../Contextos/AuthContext";
import { NavegacionContext } from "../../Contextos/NavegacionContext";
import { Pantalla } from "../../Modelos/Navegacion";
import { RolUsuario } from "../../Modelos/Usuario";
import { Colores } from "../../Tema";

interface ItemMenu {
  pantalla: Pantalla;
  etiqueta: string;
}

const menuPorRol: Record<RolUsuario, ItemMenu[]> = {
  agente: [
    { pantalla: "propiedades", etiqueta: "Propiedades" },
    { pantalla: "clientes", etiqueta: "Clientes" },
    { pantalla: "solicitudes", etiqueta: "Solicitudes" },
    { pantalla: "operaciones", etiqueta: "Operaciones" },
    { pantalla: "contratosPagos", etiqueta: "Contratos" },
    { pantalla: "reportes", etiqueta: "Reportes" },
    { pantalla: "actualizaciones", etiqueta: "Actualizaciones" },
    { pantalla: "perfil", etiqueta: "Perfil" },
  ],
  comprador: [
    { pantalla: "propiedades", etiqueta: "Propiedades" },
    { pantalla: "favoritos", etiqueta: "Favoritos" },
    { pantalla: "solicitudes", etiqueta: "Solicitudes" },
    { pantalla: "operaciones", etiqueta: "Operaciones" },
    { pantalla: "contratosPagos", etiqueta: "Contratos" },
    { pantalla: "perfil", etiqueta: "Perfil" },
  ],
  arrendatario: [
    { pantalla: "propiedades", etiqueta: "Propiedades" },
    { pantalla: "solicitudes", etiqueta: "Solicitudes" },
    { pantalla: "operaciones", etiqueta: "Operaciones" },
    { pantalla: "contratosPagos", etiqueta: "Contratos" },
    { pantalla: "perfil", etiqueta: "Perfil" },
  ],
  vendedor: [
    { pantalla: "propiedades", etiqueta: "Mis Inmuebles" },
    { pantalla: "actualizaciones", etiqueta: "Actualizaciones" },
    { pantalla: "operaciones", etiqueta: "Operaciones" },
    { pantalla: "contratosPagos", etiqueta: "Contratos" },
    { pantalla: "perfil", etiqueta: "Perfil" },
  ],
  propietario: [
    { pantalla: "propiedades", etiqueta: "Mis Inmuebles" },
    { pantalla: "actualizaciones", etiqueta: "Actualizaciones" },
    { pantalla: "operaciones", etiqueta: "Operaciones" },
    { pantalla: "contratosPagos", etiqueta: "Contratos" },
    { pantalla: "perfil", etiqueta: "Perfil" },
  ],
};

export const MenuInferiorRol = () => {
  const { usuario, autenticado } = useContext(AuthContext);
  const { pantallaActual, reiniciarA } = useContext(NavegacionContext);

  if (!autenticado || !usuario) return null;

  const opciones = menuPorRol[usuario.rol] || [];

  return (
    <View style={styles.contenedor}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.lista}
      >
        {opciones.map((item) => {
          const activo = pantallaActual === item.pantalla;
          return (
            <TouchableOpacity
              key={item.pantalla}
              style={[styles.boton, activo && styles.botonActivo]}
              onPress={() => reiniciarA(item.pantalla)}
            >
              <Text style={[styles.texto, activo && styles.textoActivo]}>
                {item.etiqueta}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: Colores.white,
    borderTopWidth: 1,
    borderTopColor: Colores.skyBlue,
    paddingVertical: 10,
  },
  lista: {
    paddingHorizontal: 12,
    gap: 8,
  },
  boton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colores.beige,
    borderWidth: 1,
    borderColor: Colores.skyBlue,
  },
  botonActivo: {
    backgroundColor: Colores.navy,
    borderColor: Colores.navy,
  },
  texto: {
    fontSize: 13,
    fontWeight: "600",
    color: Colores.navy,
  },
  textoActivo: {
    color: Colores.white,
  },
});