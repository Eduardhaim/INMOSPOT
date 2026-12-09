import React, { useContext, useEffect } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { AuthContext } from "../../Contextos/AuthContext";
import { NavegacionContext } from "../../Contextos/NavegacionContext";
import { PropiedadesContext } from "../../Contextos/PropiedadesContext";
import { Colores, EstilosGlobales } from "../../Tema";
import { EstadoVacio } from "../Comunes/EstadoVacio";

export const ListaPropiedades = () => {
  const { usuario } = useContext(AuthContext);
  const {
    propiedades,
    favoritos,
    cargarPropiedades,
    cargarFavoritos,
    cargarDetallePropiedad,
    cargarFotos,
    seleccionarPropiedad,
    agregarFavorito,
    eliminarFavorito,
  } = useContext(PropiedadesContext);
  const { irA } = useContext(NavegacionContext);

  const puedeCrear =
    usuario?.rol === "agente" ||
    usuario?.rol === "propietario" ||
    usuario?.rol === "vendedor";
  const esComprador = usuario?.rol === "comprador";

  useEffect(() => {
    cargarPropiedades();
    if (esComprador) {
      cargarFavoritos();
    }
  }, [cargarPropiedades, cargarFavoritos, esComprador]);

  const abrirDetalle = async (id: number) => {
    await cargarDetallePropiedad(id);
    await cargarFotos(id);
    irA("detallePropiedad");
  };

  return (
    <View style={styles.contenedor}>
      <View style={styles.encabezado}>
        <Text style={EstilosGlobales.tituloSeccion}>
          Resultados ({propiedades.length})
        </Text>
        {puedeCrear && (
          <TouchableOpacity
            style={EstilosGlobales.botonSecundario}
            onPress={() => {
              seleccionarPropiedad(null, false);
              irA("formularioPropiedad");
            }}
          >
            <Text style={EstilosGlobales.textoBotonSecundario}>
              + Nueva propiedad
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {propiedades.length === 0 ? (
        <EstadoVacio />
      ) : (
        propiedades.map((prop) => {
          const fav = favoritos.find((f) => f.propiedadId === prop.id);
          return (
            <View key={prop.id} style={EstilosGlobales.tarjeta}>
              <View style={styles.cabecera}>
                <Text style={styles.nombre}>
                  #{prop.id} · {prop.titulo}
                </Text>
                <View style={EstilosGlobales.badge}>
                  <Text style={EstilosGlobales.textoBadge}>{prop.estado}</Text>
                </View>
              </View>

              <Text style={styles.precio}>L. {prop.precio}</Text>

              <Text style={EstilosGlobales.textoSecundario}>
                {prop.tipo.toUpperCase()} · {prop.finalidad.toUpperCase()}
              </Text>
              <Text style={EstilosGlobales.textoSecundario}>
                {prop.zona} · {prop.ubicacion}
              </Text>

              <View style={styles.acciones}>
                <TouchableOpacity
                  style={EstilosGlobales.botonPrimario}
                  onPress={() => abrirDetalle(prop.id)}
                >
                  <Text style={EstilosGlobales.textoBotonPrimario}>
                    Ver detalle
                  </Text>
                </TouchableOpacity>

                {esComprador && (
                  <TouchableOpacity
                    style={
                      fav
                        ? EstilosGlobales.botonPeligro
                        : EstilosGlobales.botonSuave
                    }
                    onPress={() =>
                      fav ? eliminarFavorito(fav.id) : agregarFavorito(prop.id)
                    }
                  >
                    <Text
                      style={
                        fav
                          ? EstilosGlobales.textoBotonPeligro
                          : EstilosGlobales.textoBotonSuave
                      }
                    >
                      {fav ? "Quitar favorito" : "Guardar favorito"}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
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
  encabezado: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 2,
  },
  cabecera: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
  },
  nombre: {
    fontSize: 16,
    fontWeight: "700",
    color: Colores.navy,
    flex: 1,
  },
  precio: {
    fontSize: 18,
    fontWeight: "800",
    color: Colores.teal,
  },
  acciones: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 8,
  },
});