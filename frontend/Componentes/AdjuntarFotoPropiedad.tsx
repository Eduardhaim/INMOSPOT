import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";

interface AdjuntarFotoProps {
  onFotoSeleccionada: (foto: { uri: string; esArchivoLocal: boolean }) => void;
}

export const AdjuntarFotoPropiedad: React.FC<AdjuntarFotoProps> = ({
  onFotoSeleccionada,
}) => {
  const [urlFoto, setUrlFoto] = useState("");
  const [previewUri, setPreviewUri] = useState<string | null>(null);

  const elegirDesdeGaleria = async () => {
    const permiso = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permiso.granted) {
      Alert.alert("Permiso requerido", "Permite el acceso a tus fotos para adjuntar una imagen.");
      return;
    }

    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
    });

    if (!resultado.canceled && resultado.assets[0]) {
      const uri = resultado.assets[0].uri;
      setPreviewUri(uri);
      setUrlFoto("");
      onFotoSeleccionada({ uri, esArchivoLocal: true });
    }
  };

  const usarUrlManual = (texto: string) => {
    setUrlFoto(texto);
    const limpia = texto.trim();
    if (limpia) {
      setPreviewUri(limpia);
      onFotoSeleccionada({ uri: limpia, esArchivoLocal: false });
    } else {
      setPreviewUri(null);
    }
  };

  return (
    <View style={{ marginVertical: 12, gap: 8 }}>
      <Text style={{ fontWeight: "700" }}>Fotografía de la propiedad</Text>

      <TouchableOpacity
        onPress={elegirDesdeGaleria}
        style={{
          padding: 12,
          borderRadius: 8,
          backgroundColor: "#0F766E",
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#FFFFFF", fontWeight: "600" }}>
          Adjuntar foto desde dispositivo
        </Text>
      </TouchableOpacity>

      <TextInput
        placeholder="O pega aquí la URL de la imagen (https://...)"
        value={urlFoto}
        onChangeText={usarUrlManual}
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