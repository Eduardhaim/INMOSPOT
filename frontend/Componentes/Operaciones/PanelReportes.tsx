import React, { useContext, useEffect } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { OperacionesContext } from "../../Contextos/OperacionesContext";
import { Colores, EstilosGlobales } from "../../Tema";
import { EstadoVacio } from "../Comunes/EstadoVacio";

export const PanelReportes = () => {
  const {
    reporteIngresos,
    reporteDemanda,
    reporteAgentes,
    cargarReportes,
    cargando,
  } = useContext(OperacionesContext);

  useEffect(() => {
    cargarReportes();
  }, [cargarReportes]);

  return (
    <View style={styles.contenedor}>
      <View style={styles.encabezado}>
        <Text style={EstilosGlobales.tituloSeccion}>Reportes del sistema</Text>
        <TouchableOpacity
          style={EstilosGlobales.botonSecundario}
          onPress={cargarReportes}
          disabled={cargando}
        >
          <Text style={EstilosGlobales.textoBotonSecundario}>Actualizar</Text>
        </TouchableOpacity>
      </View>

      <View style={EstilosGlobales.tarjeta}>
        <Text style={EstilosGlobales.tituloSeccion}>1. Resumen de ingresos</Text>
        {reporteIngresos ? (
          <View style={styles.grid}>
            <View style={styles.kpi}>
              <Text style={styles.kpiLabel}>Total confirmado</Text>
              <Text style={styles.kpiValor}>
                L. {reporteIngresos.ingresosTotales}
              </Text>
            </View>
            <View style={styles.kpi}>
              <Text style={styles.kpiLabel}>Ventas</Text>
              <Text style={styles.kpiValor}>
                L. {reporteIngresos.ingresosVentas}
              </Text>
            </View>
            <View style={styles.kpi}>
              <Text style={styles.kpiLabel}>Alquileres</Text>
              <Text style={styles.kpiValor}>
                L. {reporteIngresos.ingresosAlquileres}
              </Text>
            </View>
            <View style={styles.kpi}>
              <Text style={styles.kpiLabel}>Pagos pendientes</Text>
              <Text style={styles.kpiValor}>
                L. {reporteIngresos.pagosPendientes}
              </Text>
            </View>
            <View style={styles.kpi}>
              <Text style={styles.kpiLabel}>Pagos vencidos</Text>
              <Text style={[styles.kpiValor, styles.kpiAlerta]}>
                L. {reporteIngresos.pagosVencidos}
              </Text>
            </View>
            <View style={styles.kpi}>
              <Text style={styles.kpiLabel}>Pagos confirmados</Text>
              <Text style={styles.kpiValor}>
                {reporteIngresos.cantidadPagos}
              </Text>
            </View>
          </View>
        ) : (
          <EstadoVacio />
        )}
      </View>

      <View style={EstilosGlobales.tarjeta}>
        <Text style={EstilosGlobales.tituloSeccion}>
          2. Demanda por propiedad ({reporteDemanda.length})
        </Text>
        {reporteDemanda.length === 0 ? (
          <EstadoVacio />
        ) : (
          reporteDemanda.map((d) => (
            <View key={d.propiedadId} style={styles.subItem}>
              <Text style={styles.negrita}>
                #{d.propiedadId} · {d.titulo}
              </Text>
              <Text style={EstilosGlobales.textoSecundario}>
                {d.tipo} · {d.finalidad} · {d.zona} · {d.estado}
              </Text>
              <Text style={styles.datoTeal}>
                Solicitudes: {d.totalSolicitudes} · Interesados únicos:{" "}
                {d.totalInteresados}
              </Text>
            </View>
          ))
        )}
      </View>

      <View style={EstilosGlobales.tarjeta}>
        <Text style={EstilosGlobales.tituloSeccion}>
          3. Desempeño de agentes ({reporteAgentes.length})
        </Text>
        {reporteAgentes.length === 0 ? (
          <EstadoVacio />
        ) : (
          reporteAgentes.map((a) => (
            <View key={a.agenteId} style={styles.subItem}>
              <Text style={styles.negrita}>
                #{a.agenteId} · {a.nombre} {a.apellido}
              </Text>
              <Text style={EstilosGlobales.textoSecundario}>
                Ventas: {a.ventas} · Alquileres: {a.alquileres}
              </Text>
              <Text style={EstilosGlobales.textoSecundario}>
                Finalizadas: {a.operacionesFinalizadas} · Pendientes:{" "}
                {a.operacionesPendientes} · Canceladas: {a.operacionesCanceladas}
              </Text>
              <Text style={styles.datoTeal}>
                Total operaciones: {a.totalOperaciones}
              </Text>
            </View>
          ))
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    padding: 12,
    gap: 12,
  },
  encabezado: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 6,
  },
  kpi: {
    width: "48%",
    backgroundColor: Colores.beige,
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: Colores.skyBlue,
  },
  kpiLabel: {
    fontSize: 11,
    color: Colores.textoSecundario,
    fontWeight: "600",
  },
  kpiValor: {
    fontSize: 15,
    fontWeight: "800",
    color: Colores.navy,
    marginTop: 2,
  },
  kpiAlerta: {
    color: Colores.errorTexto,
  },
  subItem: {
    padding: 10,
    borderRadius: 10,
    backgroundColor: Colores.beige,
    borderWidth: 1,
    borderColor: Colores.skyBlue,
    gap: 3,
    marginTop: 6,
  },
  negrita: {
    fontWeight: "700",
    color: Colores.navy,
  },
  datoTeal: {
    fontSize: 13,
    fontWeight: "700",
    color: Colores.teal,
  },
});