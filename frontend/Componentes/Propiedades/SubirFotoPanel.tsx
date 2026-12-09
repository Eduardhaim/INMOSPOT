import * as ImagePicker from "expo-image-picker";
import React, { useContext, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { AuthContext } from "../../Contextos/AuthContext";
import { NavegacionContext } from "../../Contextos/NavegacionContext";
import { PropiedadesContext } from "../../Contextos/PropiedadesContext";
import { Colores, EstilosGlobales } from "../../Tema";

export const SubirFotoPanel = () => {
  const { usuario } = useContext(AuthContext);
  const { propiedadSeleccionada, agregarFotoUrl, subirFotoArchivo, cargando } =
    useContext(PropiedadesContext);
  const { mostrarError } = useContext(NavegacionContext);

  const [url, setUrl] = useState("");

  const puedeSubir =
    usuario?.rol === "agente" ||
    usuario?.rol === "propietario" ||
    usuario?.rol === "vendedor";

  if (!propiedadSeleccionada || !puedeSubir) return null;

  const guardarUrl = async () => {
    const urlLimpia = url.trim();
    if (!urlLimpia) {
      mostrarError("Ingresa una URL de imagen válida.");
      return;
    }
    const ok = await agregarFotoUrl(propiedadSeleccionada.id, urlLimpia);
    if (ok) {
      setUrl("");
    }
  };

  const seleccionarYSubirArchivo = async () => {
    try {
      const permiso = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permiso.granted) {
        mostrarError("Se requiere permiso para acceder a la galería.");
        return;
      }

      const resultado = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.8,
      });

      if (resultado.canceled || !resultado.assets || resultado.assets.length === 0) {
        return;
      }

      const asset = resultado.assets[0];
      const nombre = asset.fileName || `foto_${Date.now()}.jpg`;
      const tipo = asset.mimeType || "image/jpeg";

      const ok = await subirFotoArchivo(propiedadSeleccionada.id, {
        uri: asset.uri,
        name: nombre,
        type: tipo,
      });

      if (ok) {
        setUrl("");
      }
    } catch {
      mostrarError("No se pudo seleccionar o subir la imagen.");
    }
  };

  return (
    <View style={[EstilosGlobales.tarjeta, styles.contenedor]}>
      <Text style={EstilosGlobales.tituloSeccion}>Agregar fotografía</Text>

      <TextInput
        style={EstilosGlobales.input}
        placeholder="https://ejemplo.com/imagen.jpg"
        placeholderTextColor={Colores.textoSecundario}
        autoCapitalize="none"
        editable={!cargando}
        value={url}
        onChangeText={setUrl}
      />

      <View style={styles.acciones}>
        <TouchableOpacity
          style={[EstilosGlobales.botonPrimario, styles.botonFlex]}
          onPress={guardarUrl}
          disabled={cargando}
        >
          <Text style={EstilosGlobales.textoBotonPrimario}>Registrar URL</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[EstilosGlobales.botonSecundario, styles.botonFlex]}
          onPress={seleccionarYSubirArchivo}
          disabled={cargando}
        >
          <Text style={EstilosGlobales.textoBotonSecundario}>
            Subir archivo
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    marginHorizontal: 12,
    marginBottom: 12,
    gap: 10,
  },
  acciones: {
    flexDirection: "row",
    gap: 8,
  },
  botonFlex: {
    flex: 1,
  },
});