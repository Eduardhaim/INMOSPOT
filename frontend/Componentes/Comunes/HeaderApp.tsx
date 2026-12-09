import React, { useContext } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { AuthContext } from "../../Contextos/AuthContext";
import { NavegacionContext } from "../../Contextos/NavegacionContext";
import { Pantalla } from "../../Modelos/Navegacion";
import { Colores } from "../../Tema";

const titulos: Record<Pantalla, string> = {
  login: "INMOSPOT",
  registro: "Crear Cuenta",
  perfil: "Mi Perfil",
  clientes: "Clientes",
  detalleCliente: "Detalle del Cliente",
  propiedades: "Propiedades",
  detallePropiedad: "Detalle de Propiedad",
  formularioPropiedad: "Gestión de Propiedad",
  favoritos: "Mis Favoritos",
  solicitudes: "Solicitudes",
  operaciones: "Operaciones",
  contratosPagos: "Contratos y Pagos",
  reportes: "Reportes",
  actualizaciones: "Actualizaciones",
};

export const HeaderApp = () => {
  const { pantallaActual, puedeVolver, volver, abrirConfirmacion } =
    useContext(NavegacionContext);
  const { usuario, autenticado, logout } = useContext(AuthContext);

  if (!autenticado || pantallaActual === "login") {
    return null;
  }
  const solicitarLogout = () => {
    abrirConfirmacion(
      "Cerrar sesión",
      "¿Deseas salir de tu cuenta actual?",
      logout,
      "Salir"
    );
  };

  return (
    <View style={styles.contenedor}>
      <View style={styles.fila}>
        {puedeVolver ? (
          <TouchableOpacity style={styles.botonVolver} onPress={volver}>
            <Text style={styles.textoBoton}>←</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.marcoLogo}>
            <Image
              source={require("../../assets/logo_inmospot.png")}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
        )}

        <View style={styles.centro}>
          <Text style={styles.titulo} numberOfLines={1}>
            {titulos[pantallaActual]}
          </Text>
          {autenticado && usuario && (
            <Text style={styles.subtitulo} numberOfLines={1}>
              {usuario.nombre} {usuario.apellido} · {usuario.rol.toUpperCase()}
            </Text>
          )}
        </View>

        {autenticado && (
          <TouchableOpacity style={styles.botonSalir} onPress={solicitarLogout}>
            <Text style={styles.textoSalir}>Salir</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: Colores.navy,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: Colores.teal,
  },
  fila: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  marcoLogo: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colores.white,
    alignItems: "center",
    justifyContent: "center",
    padding: 3,
  },
  logo: {
    width: 30,
    height: 30,
  },
  botonVolver: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colores.teal,
    alignItems: "center",
    justifyContent: "center",
  },
  textoBoton: {
    color: Colores.white,
    fontSize: 18,
    fontWeight: "700",
  },
  centro: {
    flex: 1,
  },
  titulo: {
    fontSize: 18,
    fontWeight: "700",
    color: Colores.white,
  },
  subtitulo: {
    fontSize: 11,
    color: Colores.skyBlue,
    marginTop: 2,
  },
  botonSalir: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    backgroundColor: Colores.teal,
  },
  textoSalir: {
    color: Colores.white,
    fontSize: 12,
    fontWeight: "700",
  },
});