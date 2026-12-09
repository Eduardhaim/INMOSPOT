import React, { useContext, useEffect } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { AuthContext } from "../../Contextos/AuthContext";
import { NavegacionContext } from "../../Contextos/NavegacionContext";
import { OperacionesContext } from "../../Contextos/OperacionesContext";
import { Colores, EstilosGlobales } from "../../Tema";
import { EstadoVacio } from "../Comunes/EstadoVacio";

export const ListaSolicitudes = () => {
  const { usuario } = useContext(AuthContext);
  const {
    solicitudes,
    cargarSolicitudes,
    actualizarEstadoSolicitud,
    seleccionarSolicitud,
  } = useContext(OperacionesContext);
  const { irA, abrirConfirmacion } = useContext(NavegacionContext);

  const esAgente = usuario?.rol === "agente";
  const esInteresado =
    usuario?.rol === "comprador" || usuario?.rol === "arrendatario";

  useEffect(() => {
    cargarSolicitudes();
  }, [cargarSolicitudes]);

  return (
    <View style={styles.contenedor}>
      <Text style={EstilosGlobales.tituloSeccion}>
        Solicitudes ({solicitudes.length})
      </Text>

      {solicitudes.length === 0 ? (
        <EstadoVacio />
      ) : (
        solicitudes.map((sol) => (
          <View key={sol.id} style={EstilosGlobales.tarjeta}>
            <View style={styles.cabecera}>
              <Text style={styles.nombre}>Solicitud #{sol.id}</Text>
              <View style={EstilosGlobales.badge}>
                <Text style={EstilosGlobales.textoBadge}>{sol.estado}</Text>
              </View>
            </View>

            {sol.propiedad ? (
              <Text style={styles.propiedad}>
                #{sol.propiedad.id} · {sol.propiedad.titulo} (
                {sol.propiedad.finalidad} · L. {sol.propiedad.precio})
              </Text>
            ) : (
              <Text style={EstilosGlobales.textoSecundario}>
                Propiedad #{sol.propiedadId}
              </Text>
            )}

            {sol.usuario && (
              <Text style={EstilosGlobales.textoSecundario}>
                Interesado: {sol.usuario.nombre} {sol.usuario.apellido} (#
                {sol.usuario.id})
              </Text>
            )}

            <Text style={EstilosGlobales.texto}>Mensaje: {sol.mensaje}</Text>

            <View style={styles.acciones}>
              {esAgente && sol.estado === "pendiente" && (
                <>
                  <TouchableOpacity
                    style={EstilosGlobales.botonPrimario}
                    onPress={() => actualizarEstadoSolicitud(sol.id, "aceptada")}
                  >
                    <Text style={EstilosGlobales.textoBotonPrimario}>
                      Aceptar
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={EstilosGlobales.botonPeligro}
                    onPress={() =>
                      abrirConfirmacion(
                        "Rechazar solicitud",
                        `¿Deseas rechazar la solicitud #${sol.id}?`,
                        () => actualizarEstadoSolicitud(sol.id, "rechazada"),
                        "Rechazar"
                      )
                    }
                  >
                    <Text style={EstilosGlobales.textoBotonPeligro}>
                      Rechazar
                    </Text>
                  </TouchableOpacity>
                </>
              )}

              {esAgente && sol.estado === "aceptada" && (
                <TouchableOpacity
                  style={EstilosGlobales.botonSecundario}
                  onPress={() => {
                    seleccionarSolicitud(sol);
                    irA("operaciones");
                  }}
                >
                  <Text style={EstilosGlobales.textoBotonSecundario}>
                    Crear operación
                  </Text>
                </TouchableOpacity>
              )}

              {esInteresado && sol.estado === "pendiente" && (
                <TouchableOpacity
                  style={EstilosGlobales.botonPeligro}
                  onPress={() =>
                    abrirConfirmacion(
                      "Cancelar solicitud",
                      `¿Deseas cancelar tu solicitud #${sol.id}?`,
                      () => actualizarEstadoSolicitud(sol.id, "cancelada"),
                      "Cancelar solicitud"
                    )
                  }
                >
                  <Text style={EstilosGlobales.textoBotonPeligro}>Cancelar</Text>
                </TouchableOpacity>
              )}
            </View>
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
  nombre: {
    fontSize: 15,
    fontWeight: "700",
    color: Colores.navy,
  },
  propiedad: {
    fontSize: 14,
    fontWeight: "600",
    color: Colores.teal,
  },
  acciones: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 8,
  },
});