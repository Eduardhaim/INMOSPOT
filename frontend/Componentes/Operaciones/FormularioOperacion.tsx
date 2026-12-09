
import React, { useContext, useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { AuthContext } from "../../Contextos/AuthContext";
import { NavegacionContext } from "../../Contextos/NavegacionContext";
import { OperacionesContext } from "../../Contextos/OperacionesContext";
import { Colores, EstilosGlobales } from "../../Tema";

export const FormularioOperacion = () => {
  const { usuario } = useContext(AuthContext);

  const {
    solicitudes,
    operaciones,
    solicitudSeleccionada,
    seleccionarSolicitud,
    cargarSolicitudes,
    crearOperacion,
    cargando,
  } = useContext(OperacionesContext);

  const { mostrarError } = useContext(NavegacionContext);

  const esAgente = usuario?.rol === "agente";

  const [solicitudId, setSolicitudId] = useState<number | null>(
    solicitudSeleccionada?.id ?? null
  );

  const [monto, setMonto] = useState(
    solicitudSeleccionada?.propiedad
      ? String(solicitudSeleccionada.propiedad.precio)
      : ""
  );

  useEffect(() => {
    if (esAgente) {
      cargarSolicitudes();
    }
  }, [esAgente, cargarSolicitudes]);

  useEffect(() => {
    if (solicitudSeleccionada) {
      setSolicitudId(solicitudSeleccionada.id);

      if (solicitudSeleccionada.propiedad) {
        setMonto(String(solicitudSeleccionada.propiedad.precio));
      }
    }
  }, [solicitudSeleccionada]);

  if (!esAgente) return null;

  const solicitudesAceptadas = solicitudes.filter(
    (s) =>
      s.estado === "aceptada" &&
      s.propiedad?.estado === "disponible" &&
      !operaciones.some((op) => op.solicitudId === s.id)
  );

  const solicitudValida = solicitudesAceptadas.some(
    (s) => s.id === solicitudId
  );

  const guardar = async () => {
    const montoNum = Number(monto);

    if (!solicitudId || !solicitudValida) {
      mostrarError("Selecciona una solicitud aceptada y disponible.");
      return;
    }

    if (!Number.isFinite(montoNum) || montoNum <= 0) {
      mostrarError("Ingresa un monto válido positivo.");
      return;
    }

    const ok = await crearOperacion({
      solicitudId,
      monto: montoNum,
    });

    if (ok) {
      seleccionarSolicitud(null);
      setSolicitudId(null);
      setMonto("");
    }
  };

  return (
    <View style={[EstilosGlobales.tarjeta, styles.contenedor]}>
      <Text style={EstilosGlobales.tituloSeccion}>
        Crear operación (venta o alquiler)
      </Text>

      <Text style={EstilosGlobales.subtitulo}>
        Solicitudes aceptadas
      </Text>

      {solicitudesAceptadas.length === 0 ? (
        <Text style={EstilosGlobales.textoSecundario}>
          No hay solicitudes aceptadas disponibles.
        </Text>
      ) : (
        solicitudesAceptadas.map((s) => (
          <TouchableOpacity
            key={s.id}
            style={[
              styles.opcion,
              solicitudId === s.id && styles.opcionActiva,
            ]}
            onPress={() => {
              setSolicitudId(s.id);

              if (s.propiedad) {
                setMonto(String(s.propiedad.precio));
              }
            }}
          >
            <Text
              style={[
                styles.textoOpcion,
                solicitudId === s.id && styles.textoOpcionActivo,
              ]}
            >
              Solicitud #{s.id} · {s.propiedad?.titulo}
              {"\n"}
              {s.propiedad?.finalidad === "venta"
                ? "Comprador"
                : "Arrendatario"}
              : {s.usuario?.nombre} {s.usuario?.apellido}
            </Text>
          </TouchableOpacity>
        ))
      )}

      <TextInput
        style={EstilosGlobales.input}
        placeholder="Monto (precio de venta o mensualidad)"
        placeholderTextColor={Colores.textoSecundario}
        keyboardType="decimal-pad"
        value={monto}
        onChangeText={setMonto}
      />

      <TouchableOpacity
        style={[
          EstilosGlobales.botonPrimario,
          (cargando || !solicitudValida) && styles.deshabilitado,
        ]}
        onPress={guardar}
        disabled={cargando || !solicitudValida}
      >
        <Text style={EstilosGlobales.textoBotonPrimario}>
          Registrar operación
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
