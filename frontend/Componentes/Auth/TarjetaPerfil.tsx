import React, { useContext, useEffect } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { AuthContext } from "../../Contextos/AuthContext";
import { NavegacionContext } from "../../Contextos/NavegacionContext";
import { Colores, EstilosGlobales } from "../../Tema";

export const TarjetaPerfil = () => {
  const { usuario, cargarPerfil, logout, cargando } = useContext(AuthContext);
  const { abrirConfirmacion } = useContext(NavegacionContext);

  useEffect(() => {
    cargarPerfil();
  }, [cargarPerfil]);

  if (!usuario) return null;

  const iniciales = `${usuario.nombre[0] ?? ""}${usuario.apellido[0] ?? ""}`.toUpperCase();

  return (
    <View style={styles.contenedor}>
      <View style={EstilosGlobales.tarjeta}>
        <View style={styles.cabecera}>
          <View style={styles.avatar}>
            <Text style={styles.textoAvatar}>{iniciales}</Text>
          </View>
          <View style={styles.infoCabecera}>
            <Text style={EstilosGlobales.tituloSeccion}>
              {usuario.nombre} {usuario.apellido}
            </Text>
            <View style={EstilosGlobales.badge}>
              <Text style={EstilosGlobales.textoBadge}>{usuario.rol}</Text>
            </View>
          </View>
        </View>

        <View style={styles.separador} />

        <View style={styles.filaDato}>
          <Text style={styles.clave}>ID de usuario</Text>
          <Text style={EstilosGlobales.texto}>#{usuario.id}</Text>
        </View>
        <View style={styles.filaDato}>
          <Text style={styles.clave}>Correo</Text>
          <Text style={EstilosGlobales.texto}>{usuario.correo}</Text>
        </View>
        {usuario.clienteId !== undefined && (
          <View style={styles.filaDato}>
            <Text style={styles.clave}>Ficha de cliente</Text>
            <Text style={EstilosGlobales.texto}>
              {usuario.clienteId ? `#${usuario.clienteId}` : "Sin vincular"}
            </Text>
          </View>
        )}

        <View style={styles.acciones}>
          <TouchableOpacity
            style={[EstilosGlobales.botonSecundario, styles.botonFlex]}
            onPress={cargarPerfil}
            disabled={cargando}
          >
            <Text style={EstilosGlobales.textoBotonSecundario}>Actualizar</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[EstilosGlobales.botonPeligro, styles.botonFlex]}
            onPress={() =>
              abrirConfirmacion(
                "Cerrar sesión",
                "¿Seguro que deseas cerrar tu sesión?",
                logout,
                "Cerrar sesión"
              )
            }
          >
            <Text style={EstilosGlobales.textoBotonPeligro}>Cerrar sesión</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    padding: 14,
  },
  cabecera: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: Colores.navy,
    alignItems: "center",
    justifyContent: "center",
  },
  textoAvatar: {
    color: Colores.white,
    fontSize: 20,
    fontWeight: "700",
  },
  infoCabecera: {
    flex: 1,
    gap: 4,
  },
  separador: {
    height: 1,
    backgroundColor: Colores.bordeSuave,
    marginVertical: 8,
  },
  filaDato: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  clave: {
    fontSize: 13,
    fontWeight: "600",
    color: Colores.textoSecundario,
  },
  acciones: {
    flexDirection: "row",
    gap: 10,
    marginTop: 12,
  },
  botonFlex: {
    flex: 1,
  },
});