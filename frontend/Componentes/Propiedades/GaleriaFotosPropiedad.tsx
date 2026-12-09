import React, { useContext } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { AuthContext } from "../../Contextos/AuthContext";
import { NavegacionContext } from "../../Contextos/NavegacionContext";
import { PropiedadesContext } from "../../Contextos/PropiedadesContext";
import api, { getAuthHeaders } from "../../service/Api";
import { Colores, EstilosGlobales } from "../../Tema";
import { EstadoVacio } from "../Comunes/EstadoVacio";

export const GaleriaFotosPropiedad = () => {
  const { usuario } = useContext(AuthContext);
  const { propiedadSeleccionada, fotos, eliminarFoto } =
    useContext(PropiedadesContext);
  const { abrirConfirmacion } = useContext(NavegacionContext);

  if (!propiedadSeleccionada) return null;

  const puedeEliminar =
    usuario?.rol === "agente" ||
    usuario?.rol === "propietario" ||
    usuario?.rol === "vendedor";

  return (
    <View style={styles.contenedor}>
      <Text style={EstilosGlobales.tituloSeccion}>
        Fotografías ({fotos.length})
      </Text>

      {fotos.length === 0 ? (
        <EstadoVacio />
      ) : (
        fotos.map((foto) => {
          const esLocal = foto.url.startsWith("/fotografia/archivo/");
          const source = esLocal
            ? {
                uri: `${api.defaults.baseURL ?? ""}${foto.url}`,
                headers: getAuthHeaders(),
              }
            : { uri: foto.url };

          return (
            <View key={foto.id} style={EstilosGlobales.tarjeta}>
              <Image source={source} style={styles.imagen} resizeMode="cover" />
              <Text style={EstilosGlobales.textoSecundario} numberOfLines={1}>
                #{foto.id} · {foto.url}
              </Text>
              {puedeEliminar && (
                <TouchableOpacity
                  style={[EstilosGlobales.botonPeligro, styles.boton]}
                  onPress={() =>
                    abrirConfirmacion(
                      "Eliminar fotografía",
                      "¿Deseas eliminar esta imagen de la propiedad?",
                      () => eliminarFoto(foto.id, propiedadSeleccionada.id),
                      "Eliminar"
                    )
                  }
                >
                  <Text style={EstilosGlobales.textoBotonPeligro}>
                    Eliminar foto
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          );
        })
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    paddingHorizontal: 12,
    paddingBottom: 16,
    gap: 10,
  },
  imagen: {
    width: "100%",
    height: 190,
    borderRadius: 10,
    backgroundColor: Colores.skyBlue,
  },
  boton: {
    alignSelf: "flex-start",
    marginTop: 4,
  },
});