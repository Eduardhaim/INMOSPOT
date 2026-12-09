import React, { useContext, useEffect } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { AuthContext } from "../../Contextos/AuthContext";
import { NavegacionContext } from "../../Contextos/NavegacionContext";
import { OperacionesContext } from "../../Contextos/OperacionesContext";
import { Colores, EstilosGlobales } from "../../Tema";
import { EstadoVacio } from "../Comunes/EstadoVacio";

export const ListaOperaciones = () => {
  const { usuario } = useContext(AuthContext);
  const {
    operaciones,
    cargarOperaciones,
    cancelarOperacion,
    seleccionarOperacion,
  } = useContext(OperacionesContext);
  const { irA, abrirConfirmacion } = useContext(NavegacionContext);

  const esAgente = usuario?.rol === "agente";

  useEffect(() => {
    cargarOperaciones();
  }, [cargarOperaciones]);

  return (
    <View style={styles.contenedor}>
      <Text style={EstilosGlobales.tituloSeccion}>
        Operaciones ({operaciones.length})
      </Text>

      {operaciones.length === 0 ? (
        <EstadoVacio />
      ) : (
        operaciones.map((op) => (
          <View key={op.id} style={EstilosGlobales.tarjeta}>
            <View style={styles.cabecera}>
              <Text style={styles.nombre}>
                Operación #{op.id} · {op.tipo.toUpperCase()}
              </Text>
              <View style={EstilosGlobales.badge}>
                <Text style={EstilosGlobales.textoBadge}>{op.estado}</Text>
              </View>
            </View>

            <Text style={styles.monto}>L. {op.monto}</Text>
            <Text style={EstilosGlobales.textoSecundario}>
              Propiedad: {op.propiedadTitulo ?? "No disponible"}
            </Text>

            <Text style={EstilosGlobales.textoSecundario}>
              {op.tipo === "venta" ? "Comprador" : "Arrendatario"}:{" "}
              {op.clienteNombre ?? "No disponible"}
            </Text>

            <Text style={EstilosGlobales.textoSecundario}>
              {op.tipo === "venta" ? "Vendedor" : "Arrendador"}:{" "}
              {op.titularNombre ?? "No disponible"}
            </Text>

            <Text style={EstilosGlobales.textoSecundario}>
              Agente: {op.agenteNombre ?? "No disponible"}
            </Text>

            <Text style={EstilosGlobales.textoSecundario}>
              Fecha: {op.fecha.slice(0, 10)}
            </Text>

            {esAgente && op.estado === "pendiente" && (
              <View style={styles.acciones}>
                <TouchableOpacity
                  style={EstilosGlobales.botonPrimario}
                  onPress={() => {
                    seleccionarOperacion(op);
                    irA("contratosPagos");
                  }}
                >
                  <Text style={EstilosGlobales.textoBotonPrimario}>
                    Formalizar contrato
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={EstilosGlobales.botonPeligro}
                  onPress={() =>
                    abrirConfirmacion(
                      "Cancelar operación",
                      `¿Deseas cancelar la operación #${op.id}? Esto liberará la propiedad y cancelará la solicitud.`,
                      () => cancelarOperacion(op.id),
                      "Cancelar operación"
                    )
                  }
                >
                  <Text style={EstilosGlobales.textoBotonPeligro}>Cancelar</Text>
                </TouchableOpacity>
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
  acciones: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 8,
  },
});