import React, { useContext, useEffect } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { AuthContext } from "../../Contextos/AuthContext";
import { NavegacionContext } from "../../Contextos/NavegacionContext";
import { OperacionesContext } from "../../Contextos/OperacionesContext";
import { Colores, EstilosGlobales } from "../../Tema";
import { EstadoVacio } from "../Comunes/EstadoVacio";

export const ListaContratos = () => {
  const { usuario } = useContext(AuthContext);
  const {
    contratos,
    contratoDetalle,
    cargarContratos,
    cargarContratoDetalle,
    finalizarContrato,
  } = useContext(OperacionesContext);
  const { abrirConfirmacion } = useContext(NavegacionContext);

  const esAgente = usuario?.rol === "agente";

  useEffect(() => {
    cargarContratos();
  }, [cargarContratos]);

  return (
    <View style={styles.contenedor}>
      <Text style={EstilosGlobales.tituloSeccion}>
        Contratos ({contratos.length})
      </Text>

      {contratos.length === 0 ? (
        <EstadoVacio />
      ) : (
        contratos.map((c) => (
          <View key={c.id} style={EstilosGlobales.tarjeta}>
            <View style={styles.cabecera}>
              <Text style={styles.nombre}>Contrato #{c.id}</Text>
              <View style={EstilosGlobales.badge}>
                <Text style={EstilosGlobales.textoBadge}>{c.estado}</Text>
              </View>
            </View>

            <Text style={EstilosGlobales.textoSecundario}>
              Operación #{c.operacionId}
            </Text>
            <Text style={EstilosGlobales.texto}>
              Inicio: {c.fechaInicio} · Fin: {c.fechaFin ?? "N/A (Venta)"}
            </Text>
            <Text style={EstilosGlobales.textoSecundario}>
              Condiciones: {c.condiciones}
            </Text>

            <View style={styles.acciones}>
              <TouchableOpacity
                style={EstilosGlobales.botonSuave}
                onPress={() => cargarContratoDetalle(c.id)}
              >
                <Text style={EstilosGlobales.textoBotonSuave}>Ver detalle</Text>
              </TouchableOpacity>

              {esAgente && c.estado === "vigente" && c.fechaFin && (
                <TouchableOpacity
                  style={EstilosGlobales.botonSecundario}
                  onPress={() =>
                    abrirConfirmacion(
                      "Finalizar alquiler",
                      `¿Finalizar contrato #${c.id}? Solo procede al llegar la fecha fin y sin pagos pendientes.`,
                      () => finalizarContrato(c.id),
                      "Finalizar"
                    )
                  }
                >
                  <Text style={EstilosGlobales.textoBotonSecundario}>
                    Finalizar alquiler
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        ))
      )}

      {contratoDetalle && (
        <View style={[EstilosGlobales.tarjeta, styles.detalle]}>
          <Text style={EstilosGlobales.tituloSeccion}>
            Detalle Contrato #{contratoDetalle.contrato.id}
          </Text>
          <Text style={EstilosGlobales.texto}>
            Operación #{contratoDetalle.operacion.id} ·{" "}
            {contratoDetalle.operacion.tipo.toUpperCase()} · Monto: L.{" "}
            {contratoDetalle.operacion.monto}
          </Text>
          <Text style={EstilosGlobales.textoSecundario}>
            Propiedad #{contratoDetalle.operacion.propiedadId} · Cliente #
            {contratoDetalle.operacion.clienteId}
          </Text>
        </View>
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
  detalle: {
    borderWidth: 2,
    borderColor: Colores.teal,
    backgroundColor: Colores.infoFondo,
  },
  acciones: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 8,
  },
});