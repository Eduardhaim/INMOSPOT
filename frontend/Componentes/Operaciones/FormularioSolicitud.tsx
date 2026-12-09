import React, { useContext, useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { AuthContext } from "../../Contextos/AuthContext";
import { NavegacionContext } from "../../Contextos/NavegacionContext";
import { OperacionesContext } from "../../Contextos/OperacionesContext";
import { PropiedadesContext } from "../../Contextos/PropiedadesContext";
import { Colores, EstilosGlobales } from "../../Tema";

export const FormularioSolicitud = () => {
  const { usuario } = useContext(AuthContext);
  const { propiedades, propiedadSeleccionada, cargarPropiedades } =
    useContext(PropiedadesContext);
  const { crearSolicitud, cargando } = useContext(OperacionesContext);
  const { mostrarError } = useContext(NavegacionContext);

  const esInteresado =
    usuario?.rol === "comprador" || usuario?.rol === "arrendatario";

  const [propiedadId, setPropiedadId] = useState<number | null>(
    propiedadSeleccionada?.id ?? null
  );
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    if (esInteresado && propiedades.length === 0) {
      cargarPropiedades();
    }
  }, [esInteresado, propiedades.length, cargarPropiedades]);

  useEffect(() => {
    if (propiedadSeleccionada) {
      setPropiedadId(propiedadSeleccionada.id);
    }
  }, [propiedadSeleccionada]);

  if (!esInteresado) return null;

  const enviar = async () => {
    if (!propiedadId) {
      mostrarError("Selecciona una propiedad disponible.");
      return;
    }
    const texto = mensaje.trim();
    if (!texto || texto.length > 1000) {
      mostrarError("Escribe un mensaje (entre 1 y 1000 caracteres).");
      return;
    }

    const ok = await crearSolicitud({ propiedadId, mensaje: texto });
    if (ok) {
      setMensaje("");
    }
  };

  return (
    <View style={[EstilosGlobales.tarjeta, styles.contenedor]}>
      <Text style={EstilosGlobales.tituloSeccion}>
        Nueva solicitud inmobiliaria
      </Text>

      <Text style={EstilosGlobales.subtitulo}>Selecciona la propiedad</Text>
      {propiedades.length === 0 ? (
        <Text style={EstilosGlobales.textoSecundario}>
          No hay propiedades disponibles para solicitar.
        </Text>
      ) : (
        propiedades.map((p) => (
          <TouchableOpacity
            key={p.id}
            style={[
              styles.opcion,
              propiedadId === p.id && styles.opcionActiva,
            ]}
            onPress={() => setPropiedadId(p.id)}
          >
            <Text
              style={[
                styles.textoOpcion,
                propiedadId === p.id && styles.textoOpcionActivo,
              ]}
            >
              #{p.id} · {p.titulo} ({p.finalidad} · L. {p.precio})
            </Text>
          </TouchableOpacity>
        ))
      )}

      <TextInput
        style={[EstilosGlobales.input, styles.multiline]}
        placeholder="Escribe tu mensaje de interés..."
        placeholderTextColor={Colores.textoSecundario}
        multiline
        maxLength={1000}
        value={mensaje}
        onChangeText={setMensaje}
      />

      <TouchableOpacity
        style={EstilosGlobales.botonPrimario}
        onPress={enviar}
        disabled={cargando}
      >
        <Text style={EstilosGlobales.textoBotonPrimario}>Enviar solicitud</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    margin: 12,
    gap: 10,
  },
  opcion: {
    padding: 10,
    borderRadius: 10,
    backgroundColor: Colores.beige,
    borderWidth: 1,
    borderColor: Colores.skyBlue,
  },
  opcionActiva: {
    backgroundColor: Colores.teal,
    borderColor: Colores.teal,
  },
  textoOpcion: {
    color: Colores.navy,
    fontSize: 13,
    fontWeight: "600",
  },
  textoOpcionActivo: {
    color: Colores.white,
  },
  multiline: {
    minHeight: 70,
    textAlignVertical: "top",
  },
});