import React, { useContext, useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { AuthContext } from "../../Contextos/AuthContext";
import { NavegacionContext } from "../../Contextos/NavegacionContext";
import { OperacionesContext } from "../../Contextos/OperacionesContext";
import { PropiedadesContext } from "../../Contextos/PropiedadesContext";
import { Colores, EstilosGlobales } from "../../Tema";
import { EstadoVacio } from "../Comunes/EstadoVacio";

export const ListaSolicitudesActualizacion = () => {
  const { usuario } = useContext(AuthContext);
  const { propiedades, propiedadSeleccionada, cargarPropiedades } =
    useContext(PropiedadesContext);
  const {
    solicitudesActualizacion,
    cargarSolicitudesActualizacion,
    crearSolicitudActualizacion,
    responderSolicitudActualizacion,
    cargando,
  } = useContext(OperacionesContext);
  const { mostrarError } = useContext(NavegacionContext);

  const esAgente = usuario?.rol === "agente";
  const esTitular =
    usuario?.rol === "propietario" || usuario?.rol === "vendedor";

  const [propiedadId, setPropiedadId] = useState<number | null>(
    propiedadSeleccionada?.id ?? null
  );
  const [mensaje, setMensaje] = useState("");

  const [respondiendoId, setRespondiendoId] = useState<number | null>(null);
  const [respuesta, setRespuesta] = useState("");

  useEffect(() => {
    cargarSolicitudesActualizacion();
    if (esTitular && propiedades.length === 0) {
      cargarPropiedades();
    }
  }, [
    cargarSolicitudesActualizacion,
    esTitular,
    propiedades.length,
    cargarPropiedades,
  ]);

  useEffect(() => {
    if (propiedadSeleccionada) {
      setPropiedadId(propiedadSeleccionada.id);
    }
  }, [propiedadSeleccionada]);

  const enviarSolicitud = async () => {
    if (!propiedadId) {
      mostrarError("Selecciona la propiedad a actualizar.");
      return;
    }
    const texto = mensaje.trim();
    if (!texto || texto.length > 1000) {
      mostrarError("Escribe un mensaje entre 1 y 1000 caracteres.");
      return;
    }

    const ok = await crearSolicitudActualizacion({ propiedadId, mensaje: texto });
    if (ok) setMensaje("");
  };

  const enviarRespuesta = async (
    id: number,
    estado: "atendida" | "rechazada"
  ) => {
    const texto = respuesta.trim();
    if (!texto || texto.length > 1000) {
      mostrarError("Escribe una respuesta entre 1 y 1000 caracteres.");
      return;
    }

    const ok = await responderSolicitudActualizacion(id, {
      estado,
      respuesta: texto,
    });
    if (ok) {
      setRespondiendoId(null);
      setRespuesta("");
    }
  };

  return (
    <View style={styles.contenedor}>
      {esTitular && (
        <View style={EstilosGlobales.tarjeta}>
          <Text style={EstilosGlobales.tituloSeccion}>
            Solicitar actualización de inmueble
          </Text>

          {propiedades.map((p) => (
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
                #{p.id} · {p.titulo} ({p.estado})
              </Text>
            </TouchableOpacity>
          ))}

          <TextInput
            style={[EstilosGlobales.input, styles.multiline]}
            placeholder="Describe el cambio solicitado..."
            placeholderTextColor={Colores.textoSecundario}
            multiline
            maxLength={1000}
            value={mensaje}
            onChangeText={setMensaje}
          />
          <TouchableOpacity
            style={EstilosGlobales.botonPrimario}
            onPress={enviarSolicitud}
            disabled={cargando}
          >
            <Text style={EstilosGlobales.textoBotonPrimario}>
              Enviar solicitud
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <Text style={EstilosGlobales.tituloSeccion}>
        Solicitudes de actualización ({solicitudesActualizacion.length})
      </Text>

      {solicitudesActualizacion.length === 0 ? (
        <EstadoVacio />
      ) : (
        solicitudesActualizacion.map((sol) => (
          <View key={sol.id} style={EstilosGlobales.tarjeta}>
            <View style={styles.cabecera}>
              <Text style={styles.negrita}>
                #{sol.id} · Propiedad #{sol.propiedadId}
              </Text>
              <View style={EstilosGlobales.badge}>
                <Text style={EstilosGlobales.textoBadge}>{sol.estado}</Text>
              </View>
            </View>

            <Text style={EstilosGlobales.textoSecundario}>
              Fecha: {sol.fecha}
            </Text>
            <Text style={EstilosGlobales.texto}>Mensaje: {sol.mensaje}</Text>

            {sol.respuesta && (
              <View style={styles.cajaRespuesta}>
                <Text style={styles.negrita}>Respuesta del agente:</Text>
                <Text style={EstilosGlobales.texto}>{sol.respuesta}</Text>
                {sol.fechaRespuesta && (
                  <Text style={EstilosGlobales.textoSecundario}>
                    {sol.fechaRespuesta}
                  </Text>
                )}
              </View>
            )}

            {esAgente && sol.estado === "pendiente" && (
              <View style={styles.seccionRespuesta}>
                {respondiendoId === sol.id ? (
                  <>
                    <TextInput
                      style={[EstilosGlobales.input, styles.multiline]}
                      placeholder="Escribe la respuesta del agente..."
                      placeholderTextColor={Colores.textoSecundario}
                      multiline
                      maxLength={1000}
                      value={respuesta}
                      onChangeText={setRespuesta}
                    />
                    <View style={styles.acciones}>
                      <TouchableOpacity
                        style={EstilosGlobales.botonPrimario}
                        onPress={() => enviarRespuesta(sol.id, "atendida")}
                        disabled={cargando}
                      >
                        <Text style={EstilosGlobales.textoBotonPrimario}>
                          Atendida
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={EstilosGlobales.botonPeligro}
                        onPress={() => enviarRespuesta(sol.id, "rechazada")}
                        disabled={cargando}
                      >
                        <Text style={EstilosGlobales.textoBotonPeligro}>
                          Rechazar
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={EstilosGlobales.botonSuave}
                        onPress={() => setRespondiendoId(null)}
                      >
                        <Text style={EstilosGlobales.textoBotonSuave}>
                          Cancelar
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </>
                ) : (
                  <TouchableOpacity
                    style={[EstilosGlobales.botonSecundario, styles.botonAuto]}
                    onPress={() => setRespondiendoId(sol.id)}
                  >
                    <Text style={EstilosGlobales.textoBotonSecundario}>
                      Responder solicitud
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            )}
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
  negrita: {
    fontWeight: "700",
    color: Colores.navy,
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
  cajaRespuesta: {
    backgroundColor: Colores.infoFondo,
    padding: 10,
    borderRadius: 10,
    borderLeftWidth: 3,
    borderLeftColor: Colores.teal,
    gap: 2,
    marginTop: 4,
  },
  seccionRespuesta: {
    marginTop: 8,
    gap: 8,
  },
  acciones: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  botonAuto: {
    alignSelf: "flex-start",
  },
});