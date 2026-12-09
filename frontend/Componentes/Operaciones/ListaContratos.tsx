
import React, { useContext, useEffect, useState } from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { AuthContext } from "../../Contextos/AuthContext";
import { NavegacionContext } from "../../Contextos/NavegacionContext";
import { OperacionesContext } from "../../Contextos/OperacionesContext";
import { Colores, EstilosGlobales } from "../../Tema";
import { EstadoVacio } from "../Comunes/EstadoVacio";

export const ListaContratos = () => {
  const { usuario } = useContext(AuthContext);

  const {
    contratos,
    operaciones,
    contratoDetalle,
    cargarContratos,
    cargarOperaciones,
    cargarContratoDetalle,
    finalizarContrato,
  } = useContext(OperacionesContext);

  const { abrirConfirmacion } = useContext(NavegacionContext);

  const esAgente = usuario?.rol === "agente";

  const [detalleId, setDetalleId] = useState<number | null>(null);

  useEffect(() => {
    cargarContratos();
    cargarOperaciones();
  }, [cargarContratos, cargarOperaciones]);

  const buscarOperacion = (id: number) =>
    operaciones.find((op) => op.id === id);

  const cerrarDetalle = () => {
    setDetalleId(null);
  };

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
              <Text style={styles.nombre}>
                Contrato #{c.id}
              </Text>

              <View style={EstilosGlobales.badge}>
                <Text style={EstilosGlobales.textoBadge}>
                  {c.estado}
                </Text>
              </View>
            </View>

            <Text style={EstilosGlobales.textoSecundario}>
              Propiedad:{" "}
              {buscarOperacion(c.operacionId)?.propiedadTitulo ??
                "No disponible"}
            </Text>

            <Text style={EstilosGlobales.textoSecundario}>
              {buscarOperacion(c.operacionId)?.tipo === "venta"
                ? "Comprador"
                : "Arrendatario"}
              :{" "}
              {buscarOperacion(c.operacionId)?.clienteNombre ??
                "No disponible"}
            </Text>

            <Text style={EstilosGlobales.textoSecundario}>
              Titular:{" "}
              {buscarOperacion(c.operacionId)?.titularNombre ??
                "No disponible"}
            </Text>

            <Text style={EstilosGlobales.texto}>
              Inicio: {c.fechaInicio} · Fin:{" "}
              {c.fechaFin ?? "N/A (Venta)"}
            </Text>

            <Text style={EstilosGlobales.textoSecundario}>
              Condiciones: {c.condiciones}
            </Text>

            <View style={styles.acciones}>
              <TouchableOpacity
                style={EstilosGlobales.botonSuave}
                onPress={() => {
                  setDetalleId(c.id);
                  cargarContratoDetalle(c.id);
                }}
              >
                <Text style={EstilosGlobales.textoBotonSuave}>
                  Ver detalle
                </Text>
              </TouchableOpacity>

              {esAgente &&
                c.estado === "vigente" &&
                c.fechaFin && (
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
                    <Text
                      style={EstilosGlobales.textoBotonSecundario}
                    >
                      Finalizar alquiler
                    </Text>
                  </TouchableOpacity>
                )}
            </View>
          </View>
        ))
      )}

      {contratoDetalle &&
        contratoDetalle.contrato.id === detalleId && (
          <Modal
            visible={true}
            transparent
            animationType="fade"
            onRequestClose={cerrarDetalle}
          >
            <View style={styles.fondoModal}>
              <View style={styles.cajaModal}>
                <Text style={EstilosGlobales.tituloSeccion}>
                  Detalle Contrato #{contratoDetalle.contrato.id}
                </Text>

                <Text style={EstilosGlobales.texto}>
                  Tipo:{" "}
                  {contratoDetalle.operacion.tipo.toUpperCase()}
                </Text>

                <Text style={styles.monto}>
                  L. {contratoDetalle.operacion.monto}
                </Text>

                <Text style={EstilosGlobales.textoSecundario}>
                  Propiedad:{" "}
                  {buscarOperacion(contratoDetalle.operacion.id)
                    ?.propiedadTitulo ?? "No disponible"}
                </Text>

                <Text style={EstilosGlobales.textoSecundario}>
                  {contratoDetalle.operacion.tipo === "venta"
                    ? "Comprador"
                    : "Arrendatario"}
                  :{" "}
                  {buscarOperacion(contratoDetalle.operacion.id)
                    ?.clienteNombre ?? "No disponible"}
                </Text>

                <Text style={EstilosGlobales.textoSecundario}>
                  Titular:{" "}
                  {buscarOperacion(contratoDetalle.operacion.id)
                    ?.titularNombre ?? "No disponible"}
                </Text>

                <Text style={EstilosGlobales.textoSecundario}>
                  Agente:{" "}
                  {buscarOperacion(contratoDetalle.operacion.id)
                    ?.agenteNombre ?? "No disponible"}
                </Text>

                <Text style={EstilosGlobales.texto}>
                  Inicio: {contratoDetalle.contrato.fechaInicio}
                </Text>

                <Text style={EstilosGlobales.texto}>
                  Fin:{" "}
                  {contratoDetalle.contrato.fechaFin ??
                    "N/A (Venta)"}
                </Text>

                <Text style={EstilosGlobales.texto}>
                  Estado:{" "}
                  {contratoDetalle.contrato.estado.toUpperCase()}
                </Text>

                <TouchableOpacity
                  style={EstilosGlobales.botonPrimario}
                  onPress={cerrarDetalle}
                >
                  <Text style={EstilosGlobales.textoBotonPrimario}>
                    Cerrar
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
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
  acciones: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 8,
  },
  fondoModal: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "rgba(47, 65, 86, 0.55)",
  },
  cajaModal: {
    backgroundColor: Colores.white,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colores.skyBlue,
    gap: 12,
  },
  monto: {
    fontSize: 22,
    fontWeight: "700",
    color: Colores.teal,
  },
});
