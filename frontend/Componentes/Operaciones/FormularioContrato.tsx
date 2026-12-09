import React, { useContext, useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { AuthContext } from "../../Contextos/AuthContext";
import { NavegacionContext } from "../../Contextos/NavegacionContext";
import { OperacionesContext } from "../../Contextos/OperacionesContext";
import { ContratoPayload } from "../../Modelos/Contrato";
import { Colores, EstilosGlobales } from "../../Tema";

export const FormularioContrato = () => {
  const { usuario } = useContext(AuthContext);
  const {
    operaciones,
    operacionSeleccionada,
    seleccionarOperacion,
    cargarOperaciones,
    crearContrato,
    cargando,
  } = useContext(OperacionesContext);
  const { mostrarError } = useContext(NavegacionContext);

  const esAgente = usuario?.rol === "agente";

  const [operacionId, setOperacionId] = useState<number | null>(
    operacionSeleccionada?.id ?? null
  );
  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");
  const [condiciones, setCondiciones] = useState("");

  useEffect(() => {
    if (esAgente) {
      cargarOperaciones();
    }
  }, [esAgente, cargarOperaciones]);

  useEffect(() => {
    if (operacionSeleccionada) {
      setOperacionId(operacionSeleccionada.id);
    }
  }, [operacionSeleccionada]);

  if (!esAgente) return null;

  const operacionesPendientes = operaciones.filter((o) => o.estado === "pendiente");
  const opActiva = operacionesPendientes.find((o) => o.id === operacionId) || null;
  const esAlquiler = opActiva?.tipo === "alquiler";

  const guardar = async () => {
    if (!operacionId || !opActiva) {
      mostrarError("Selecciona una operación pendiente.");
      return;
    }
    if (!fechaInicio.trim() || !condiciones.trim()) {
      mostrarError("Ingresa fecha de inicio (YYYY-MM-DD) y condiciones.");
      return;
    }
    if (esAlquiler && !fechaFin.trim()) {
      mostrarError("Para alquiler, la fecha de fin (YYYY-MM-DD) es obligatoria.");
      return;
    }

    const payload: ContratoPayload = {
      operacionId,
      fechaInicio: fechaInicio.trim(),
      condiciones: condiciones.trim(),
      fechaFin: esAlquiler ? fechaFin.trim() : null,
    };

    const ok = await crearContrato(payload);
    if (ok) {
      seleccionarOperacion(null);
      setOperacionId(null);
      setFechaInicio("");
      setFechaFin("");
      setCondiciones("");
    }
  };

  return (
    <View style={[EstilosGlobales.tarjeta, styles.contenedor]}>
      <Text style={EstilosGlobales.tituloSeccion}>Formalizar contrato</Text>

      <Text style={EstilosGlobales.subtitulo}>Operaciones pendientes</Text>
      {operacionesPendientes.length === 0 ? (
        <Text style={EstilosGlobales.textoSecundario}>
          No hay operaciones pendientes por formalizar.
        </Text>
      ) : (
        operacionesPendientes.map((op) => (
          <TouchableOpacity
            key={op.id}
            style={[
              styles.opcion,
              operacionId === op.id && styles.opcionActiva,
            ]}
            onPress={() => setOperacionId(op.id)}
          >
            <Text
              style={[
                styles.textoOpcion,
                operacionId === op.id && styles.textoOpcionActivo,
              ]}
            >
              Op #{op.id} · {op.tipo} · L. {op.monto} · Prop #{op.propiedadId}
            </Text>
          </TouchableOpacity>
        ))
      )}

      <TextInput
        style={EstilosGlobales.input}
        placeholder="Fecha inicio (YYYY-MM-DD)"
        placeholderTextColor={Colores.textoSecundario}
        value={fechaInicio}
        onChangeText={setFechaInicio}
      />

      {esAlquiler && (
        <TextInput
          style={EstilosGlobales.input}
          placeholder="Fecha fin (YYYY-MM-DD)"
          placeholderTextColor={Colores.textoSecundario}
          value={fechaFin}
          onChangeText={setFechaFin}
        />
      )}

      <TextInput
        style={[EstilosGlobales.input, styles.multiline]}
        placeholder="Condiciones del contrato"
        placeholderTextColor={Colores.textoSecundario}
        multiline
        value={condiciones}
        onChangeText={setCondiciones}
      />

      <TouchableOpacity
        style={EstilosGlobales.botonPrimario}
        onPress={guardar}
        disabled={cargando || !opActiva}
      >
        <Text style={EstilosGlobales.textoBotonPrimario}>Crear contrato</Text>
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
    minHeight: 65,
    textAlignVertical: "top",
  },
});