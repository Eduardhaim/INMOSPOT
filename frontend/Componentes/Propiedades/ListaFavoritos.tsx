import React, { useContext, useEffect } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { NavegacionContext } from "../../Contextos/NavegacionContext";
import { PropiedadesContext } from "../../Contextos/PropiedadesContext";
import { Colores, EstilosGlobales } from "../../Tema";
import { EstadoVacio } from "../Comunes/EstadoVacio";

export const ListaFavoritos = () => {
  const {
    favoritos,
    cargarFavoritos,
    eliminarFavorito,
    cargarDetallePropiedad,
    cargarFotos,
  } = useContext(PropiedadesContext);
  const { irA, abrirConfirmacion } = useContext(NavegacionContext);

  useEffect(() => {
    cargarFavoritos();
  }, [cargarFavoritos]);

  return (
    <View style={styles.contenedor}>
      <Text style={EstilosGlobales.tituloSeccion}>
        Mis favoritos ({favoritos.length})
      </Text>

      {favoritos.length === 0 ? (
        <EstadoVacio />
      ) : (
        favoritos.map((fav) => (
          <View key={fav.id} style={EstilosGlobales.tarjeta}>
            {fav.propiedad ? (
              <>
                <View style={styles.cabecera}>
                  <Text style={styles.nombre}>{fav.propiedad.titulo}</Text>
                  <View style={EstilosGlobales.badge}>
                    <Text style={EstilosGlobales.textoBadge}>
                      {fav.propiedad.estado}
                    </Text>
                  </View>
                </View>
                <Text style={styles.precio}>L. {fav.propiedad.precio}</Text>
                <Text style={EstilosGlobales.textoSecundario}>
                  {fav.propiedad.tipo} · {fav.propiedad.finalidad} ·{" "}
                  {fav.propiedad.zona}
                </Text>
              </>
            ) : (
              <Text style={EstilosGlobales.textoSecundario}>
                Propiedad #{fav.propiedadId} ya no está disponible.
              </Text>
            )}

            <View style={styles.acciones}>
              {fav.propiedad && (
                <TouchableOpacity
                  style={EstilosGlobales.botonPrimario}
                  onPress={async () => {
                    await cargarDetallePropiedad(fav.propiedadId);
                    await cargarFotos(fav.propiedadId);
                    irA("detallePropiedad");
                  }}
                >
                  <Text style={EstilosGlobales.textoBotonPrimario}>
                    Ver detalle
                  </Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity
                style={EstilosGlobales.botonPeligro}
                onPress={() =>
                  abrirConfirmacion(
                    "Quitar favorito",
                    "¿Deseas quitar esta propiedad de tus favoritos?",
                    () => eliminarFavorito(fav.id),
                    "Quitar"
                  )
                }
              >
                <Text style={EstilosGlobales.textoBotonPeligro}>Eliminar</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    padding: 12,
    gap: 10,
  },
  cabecera: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  nombre: {
    fontSize: 15,
    fontWeight: "700",
    color: Colores.navy,
    flex: 1,
  },
  precio: {
    fontSize: 17,
    fontWeight: "800",
    color: Colores.teal,
  },
  acciones: {
    flexDirection: "row",
    gap: 8,
    marginTop: 8,
  },
});