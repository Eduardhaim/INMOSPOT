
import React, { useContext, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { AuthContext } from "../../Contextos/AuthContext";
import { NavegacionContext } from "../../Contextos/NavegacionContext";
import { OperacionesContext } from "../../Contextos/OperacionesContext";
import { Colores, EstilosGlobales } from "../../Tema";

export const FormularioPago = () => {
  const { usuario } = useContext(AuthContext);

  const {
    contratos,
    operaciones,
    pagos,
    crearPago,
    cargando,
  } = useContext(OperacionesContext);

  const { mostrarError } = useContext(NavegacionContext);

  const esAgente = usuario?.rol === "agente";

  const [contratoId, setContratoId] = useState<number | null>(null);
  const [monto, setMonto] = useState("");
  const [fechaVencimiento, setFechaVencimiento] = useState("");
  const [observacion, setObservacion] = useState("");

  if (!esAgente) return null;

  const contratosDisponibles = contratos.filter((c) => {
    const op = operaciones.find((o) => o.id === c.operacionId);

    if (!op || op.estado !== "finalizada") return false;

    if (op.tipo === "alquiler") {
      return c.estado === "vigente";
    }

    const totalRegistrado = pagos
      .filter((p) => p.contratoId === c.id)
      .reduce(
        (total, p) => total + Math.round(Number(p.monto) * 100),
        0
      );

    return totalRegistrado < Math.round(Number(op.monto) * 100);
  });

  const contratoValido = contratosDisponibles.some(
    (c) => c.id === contratoId
  );

  const guardar = async () => {
    const montoNum = Number(monto);

    if (!contratoId || !contratoValido) {
      mostrarError("Selecciona un contrato disponible.");
      return;
    }

    if (!Number.isFinite(montoNum) || montoNum <= 0) {
      mostrarError("Ingresa un monto válido positivo.");
      return;
    }

    if (!fechaVencimiento.trim()) {
      mostrarError("Ingresa la fecha de vencimiento (YYYY-MM-DD).");
      return;
    }

    const ok = await crearPago({
      contratoId,
      monto: montoNum,
      fechaVencimiento: fechaVencimiento.trim(),
      observacion: observacion.trim() || undefined,
    });

    if (ok) {
      setContratoId(null);
      setMonto("");
      setFechaVencimiento("");
      setObservacion("");
    }
  };

  return (
    <View style={[EstilosGlobales.tarjeta, styles.contenedor]}>
      <Text style={EstilosGlobales.tituloSeccion}>
        Registrar cuota / pago
      </Text>

      <Text style={EstilosGlobales.subtitulo}>
        Selecciona contrato
      </Text>

      {contratosDisponibles.length === 0 ? (
        <Text style={EstilosGlobales.textoSecundario}>
          No hay contratos disponibles.
        </Text>
      ) : (
        contratosDisponibles.map((c) => (
          <TouchableOpacity
            key={c.id}
            style={[
              styles.opcion,
              contratoId === c.id && styles.opcionActiva,
            ]}
            onPress={() => setContratoId(c.id)}
          >
            <Text
              style={[
                styles.textoOpcion,
                contratoId === c.id && styles.textoOpcionActivo,
              ]}
            >
              Contrato #{c.id} (Op #{c.operacionId} · {c.estado})
            </Text>
          </TouchableOpacity>
        ))
      )}

      <TextInput
        style={EstilosGlobales.input}
        placeholder="Monto"
        placeholderTextColor={Colores.textoSecundario}
        keyboardType="decimal-pad"
        value={monto}
        onChangeText={setMonto}
      />

      <TextInput
        style={EstilosGlobales.input}
        placeholder="Fecha vencimiento (YYYY-MM-DD)"
        placeholderTextColor={Colores.textoSecundario}
        value={fechaVencimiento}
        onChangeText={setFechaVencimiento}
      />

      <TextInput
        style={EstilosGlobales.input}
        placeholder="Observación (opcional)"
        placeholderTextColor={Colores.textoSecundario}
        value={observacion}
        onChangeText={setObservacion}
      />

      <TouchableOpacity
        style={[
          EstilosGlobales.botonPrimario,
          (cargando || !contratoValido) && styles.deshabilitado,
        ]}
        onPress={guardar}
        disabled={cargando || !contratoValido}
      >
        <Text style={EstilosGlobales.textoBotonPrimario}>
          Registrar pago
        </Text>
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
  deshabilitado: {
    opacity: 0.5,
  },
});
