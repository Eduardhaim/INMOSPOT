
import React, { useContext, useEffect, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { AuthContext } from "../../Contextos/AuthContext";
import { NavegacionContext } from "../../Contextos/NavegacionContext";
import { PropiedadesContext } from "../../Contextos/PropiedadesContext";
import api from "../../service/Api";
import { Colores, EstilosGlobales } from "../../Tema";
import { EstadoVacio } from "../Comunes/EstadoVacio";

// Cargar fotografías protegidas por el token
const ImagenPropiedad = ({ url }: { url: string }) => {
  const { token } = useContext(AuthContext);
  const [imagen, setImagen] = useState("");
  const [error, setError] = useState(false);

  const esLocal = url.startsWith("/fotografia/archivo/");

  useEffect(() => {
    let activo = true;

    setImagen("");
    setError(false);

    if (!esLocal) {
      setImagen(url);
      return;
    }

    const cargarImagen = async () => {
      try {
        if (!token) {
          throw new Error("Sesión no disponible");
        }

        const respuesta = await fetch(
          `${api.defaults.baseURL ?? ""}${url}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!respuesta.ok) {
          throw new Error("No se pudo cargar la fotografía");
        }

        const archivo = await respuesta.blob();
        const lector = new FileReader();

        lector.onloadend = () => {
          if (activo) {
            if (typeof lector.result === "string") {
              setImagen(lector.result);
            } else {
              setError(true);
            }
          }
        };

        lector.onerror = () => {
          if (activo) setError(true);
        };

        lector.readAsDataURL(archivo);
      } catch {
        if (activo) setError(true);
      }
    };

    cargarImagen();

    return () => {
      activo = false;
    };
  }, [url, token, esLocal]);

  if (error) {
    return (
      <View style={[styles.imagen, styles.centrado]}>
        <Text>No se pudo mostrar la fotografía.</Text>
      </View>
    );
  }

  if (!imagen) {
    return (
      <View style={[styles.imagen, styles.centrado]}>
        <Text>Cargando fotografía...</Text>
      </View>
    );
  }

  return (
    <Image
      source={{ uri: imagen }}
      style={styles.imagen}
      resizeMode="cover"
      onError={() => setError(true)}
    />
  );
};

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
        fotos.map((foto) => (
          <View key={foto.id} style={EstilosGlobales.tarjeta}>
            <ImagenPropiedad url={foto.url} />

            <Text
              style={EstilosGlobales.textoSecundario}
              numberOfLines={1}
            >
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
        ))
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
  centrado: {
    justifyContent: "center",
    alignItems: "center",
  },
  boton: {
    alignSelf: "flex-start",
    marginTop: 4,
  },
});
