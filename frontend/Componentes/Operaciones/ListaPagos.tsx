import React, { useContext, useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { AuthContext } from "../../Contextos/AuthContext";
import { OperacionesContext } from "../../Contextos/OperacionesContext";
import { MetodoPago } from "../../Modelos/Pago";
import { Colores, EstilosGlobales } from "../../Tema";
import { EstadoVacio } from "../Comunes/EstadoVacio";

const metodos: MetodoPago[] = ["efectivo", "transferencia", "tarjeta", "cheque"];

export const ListaPagos = () => {
  const { usuario } = useContext(AuthContext);
 const {
  pagos,
  contratos,
  operaciones,
  cargarPagos,
  confirmarPago,
  cargando,
} = useContext(OperacionesContext);

const buscarOperacionPago = (contratoId: number) => {
  const contrato = contratos.find((c) => c.id === contratoId);

  return operaciones.find(
    (op) => op.id === contrato?.operacionId
  );
};
  const esAgente = usuario?.rol === "agente";

  const [pagoConfirmandoId, setPagoConfirmandoId] = useState<number | null>(null);
  const [metodoPago, setMetodoPago] = useState<MetodoPago>("transferencia");
  const [observacion, setObservacion] = useState("");

  useEffect(() => {
    cargarPagos();
  }, [cargarPagos]);

  const ejecutarConfirmacion = async (id: number) => {
    const ok = await confirmarPago(id, {
      metodoPago,
      observacion: observacion.trim() || undefined,
    });
    if (ok) {
      setPagoConfirmandoId(null);
      setObservacion("");
    }
  };

  return (
    <View style={styles.contenedor}>
      <Text style={EstilosGlobales.tituloSeccion}>Pagos ({pagos.length})</Text>

      {pagos.length === 0 ? (
        <EstadoVacio />
      ) : (
        pagos.map((p) => (
          <View key={p.id} style={EstilosGlobales.tarjeta}>
            <View style={styles.cabecera}>
              <Text style={styles.nombre}>
                Pago #{p.id} · Contrato #{p.contratoId}
              </Text>
              <View
                style={[
                  EstilosGlobales.badge,
                  p.estado === "pagado" && styles.badgePagado,
                  p.estado === "vencido" && styles.badgeVencido,
                ]}
              >
                <Text
                  style={[
                    EstilosGlobales.textoBadge,
                    p.estado === "pagado" && styles.textoPagado,
                    p.estado === "vencido" && styles.textoVencido,
                  ]}
                >
                  {p.estado}
                </Text>
              </View>
            </View>

           <Text style={styles.monto}>L. {p.monto}</Text>

<Text style={EstilosGlobales.textoSecundario}>
  Cliente: {buscarOperacionPago(p.contratoId)?.clienteNombre ?? "No disponible"}
</Text>

<Text style={EstilosGlobales.textoSecundario}>
  Propiedad: {buscarOperacionPago(p.contratoId)?.propiedadTitulo ?? "No disponible"}
</Text>
            <Text style={EstilosGlobales.textoSecundario}>
              Vencimiento: {p.fechaVencimiento}
            </Text>
            {p.fechaPago && (
              <Text style={EstilosGlobales.textoSecundario}>
                Fecha pago: {p.fechaPago}
              </Text>
            )}
            {p.metodoPago && (
              <Text style={EstilosGlobales.textoSecundario}>
                Método: {p.metodoPago}
              </Text>
            )}
            {p.observacion && (
              <Text style={EstilosGlobales.texto}>Obs: {p.observacion}</Text>
            )}

            {esAgente && p.estado !== "pagado" && (
              <View style={styles.seccionConfirmar}>
                {pagoConfirmandoId === p.id ? (
                  <>
                    <Text style={EstilosGlobales.subtitulo}>
                      Método de pago
                    </Text>
                    <View style={styles.filaWrap}>
                      {metodos.map((m) => (
                        <TouchableOpacity
                          key={m}
                          style={[
                            EstilosGlobales.chip,
                            metodoPago === m && EstilosGlobales.chipActivo,
                          ]}
                          onPress={() => setMetodoPago(m)}
                        >
                          <Text
                            style={[
                              EstilosGlobales.textoChip,
                              metodoPago === m && EstilosGlobales.textoChipActivo,
                            ]}
                          >
                            {m}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                    <TextInput
                      style={EstilosGlobales.input}
                      placeholder="Observación (opcional)"
                      placeholderTextColor={Colores.textoSecundario}
                      value={observacion}
                      onChangeText={setObservacion}
                    />
                    <View style={styles.filaWrap}>
                      <TouchableOpacity
                        style={EstilosGlobales.botonPrimario}
                        onPress={() => ejecutarConfirmacion(p.id)}
                        disabled={cargando}
                      >
                        <Text style={EstilosGlobales.textoBotonPrimario}>
                          Confirmar pago
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={EstilosGlobales.botonSuave}
                        onPress={() => setPagoConfirmandoId(null)}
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
                    onPress={() => setPagoConfirmandoId(p.id)}
                  >
                    <Text style={EstilosGlobales.textoBotonSecundario}>
                      Marcar como pagado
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
  nombre: {
    fontSize: 15,
    fontWeight: "700",
    color: Colores.navy,
  },
  monto: {
    fontSize: 17,
    fontWeight: "800",
    color: Colores.teal,
  },
  badgePagado: {
    backgroundColor: Colores.exitoFondo,
  },
  textoPagado: {
    color: Colores.exitoTexto,
  },
  badgeVencido: {
    backgroundColor: Colores.errorFondo,
  },
  textoVencido: {
    color: Colores.errorTexto,
  },
  seccionConfirmar: {
    marginTop: 8,
    gap: 8,
  },
  filaWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  botonAuto: {
    alignSelf: "flex-start",
  },
});