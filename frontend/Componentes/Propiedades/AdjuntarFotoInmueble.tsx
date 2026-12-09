import React, { useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  Platform,
} from "react-native";
import * as ImagePicker from "expo-image-picker";

export interface ArchivoInmuebleSeleccionado {
  uri: string;
  nombre: string;
  tipoMime: string;
  archivoWeb?: File;
  esArchivoSubido: boolean;
}

interface AdjuntarFotoInmuebleProps {
  onFotoSeleccionada: (foto: ArchivoInmuebleSeleccionado | null) => void;
}

export const AdjuntarFotoInmueble: React.FC<AdjuntarFotoInmuebleProps> = ({
  onFotoSeleccionada,
}) => {
  const [urlManual, setUrlManual] = useState("");
  const [previewUri, setPreviewUri] = useState<string | null>(null);
  const [nombreArchivo, setNombreArchivo] = useState<string | null>(null);
  const inputFileRef = useRef<HTMLInputElement | null>(null);

  const abrirSelectorArchivo = async () => {
    if (Platform.OS === "web") {
      inputFileRef.current?.click();
      return;
    }

    const permiso = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permiso.granted) {
      Alert.alert(
        "Permiso requerido",
        "Habilita el acceso a tus archivos o fotos para subir la imagen del inmueble."
      );
      return;
    }

    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.85,
    });

    if (!resultado.canceled && resultado.assets[0]) {
      const asset = resultado.assets[0];
      const nombre = asset.fileName ?? `inmueble_${Date.now()}.jpg`;
      const tipoMime = asset.mimeType ?? "image/jpeg";

      setUrlManual("");
      setPreviewUri(asset.uri);
      setNombreArchivo(nombre);
      onFotoSeleccionada({
        uri: asset.uri,
        nombre,
        tipoMime,
        esArchivoSubido: true,
      });
    }
  };

  const manejarCambioArchivoWeb = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const objectUrl = URL.createObjectURL(file);
    setUrlManual("");
    setPreviewUri(objectUrl);
    setNombreArchivo(file.name);
    onFotoSeleccionada({
      uri: objectUrl,
      nombre: file.name,
      tipoMime: file.type || "image/*",
      archivoWeb: file,
      esArchivoSubido: true,
    });
  };

  const manejarCambioUrl = (texto: string) => {
    setUrlManual(texto);
    const limpia = texto.trim();

    if (!limpia) {
      setPreviewUri(null);
      setNombreArchivo(null);
      onFotoSeleccionada(null);
      return;
    }

    setPreviewUri(limpia);
    setNombreArchivo(null);
    onFotoSeleccionada({
      uri: limpia,
      nombre: "url_externa",
      tipoMime: "image/*",
      esArchivoSubido: false,
    });
  };

  return (
    <View style={{ marginVertical: 12, gap: 8 }}>
      <Text style={{ fontWeight: "700" }}>Archivo / Fotografía del inmueble</Text>

      {Platform.OS === "web" && (
        <input
          ref={inputFileRef}
          type="file"
          accept="image/*"
          onChange={manejarCambioArchivoWeb}
          style={{ display: "none" }}
        />
      )}

      <TouchableOpacity
        onPress={abrirSelectorArchivo}
        style={{
          padding: 12,
          borderRadius: 8,
          backgroundColor: "#0F766E",
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#FFFFFF", fontWeight: "600" }}>
          Subir archivo de imagen
        </Text>
      </TouchableOpacity>

      {nombreArchivo ? (
        <Text style={{ fontSize: 12, color: "#334155" }}>
          Archivo seleccionado: {nombreArchivo}
        </Text>
      ) : null}

      <TextInput
        placeholder="O ingresa una URL de imagen (https://...)"
        value={urlManual}
        onChangeText={manejarCambioUrl}
        autoCapitalize="none"
        style={{
          borderWidth: 1,
          borderColor: "#CBD5E1",
          borderRadius: 8,
          padding: 10,
          backgroundColor: "#FFFFFF",
        }}
      />

      {previewUri ? (
        <Image
          source={{ uri: previewUri }}
          style={{ width: "100%", height: 180, borderRadius: 8, marginTop: 4 }}
          resizeMode="cover"
        />
      ) : null}
    </View>
  );
};