import React, { ReactNode, useCallback, useContext, useEffect, useState } from "react";
import { AuthContext } from "../Contextos/AuthContext";
import { NavegacionContext } from "../Contextos/NavegacionContext";
import { OperacionesContext } from "../Contextos/OperacionesContext";
import {
  Contrato,
  ContratoDetalleResponse,
  ContratoPayload,
  FinalizarContratoResponse,
} from "../Modelos/Contrato";
import { Operacion, OperacionPayload } from "../Modelos/Operacion";
import { ConfirmarPagoPayload, Pago, PagoPayload } from "../Modelos/Pago";
import {
  ReporteAgenteItem,
  ReporteDemandaItem,
  ReporteIngresos,
} from "../Modelos/Reporte";
import {
  EstadoSolicitud,
  Solicitud,
  SolicitudPayload,
} from "../Modelos/Solicitud";
import {
  ResponderActualizacionPayload,
  SolicitudActualizacion,
  SolicitudActualizacionPayload,
} from "../Modelos/SolicitudActualizacion";
import api, { extraerMensajeError } from "../service/Api";

export const OperacionesProvider = ({ children }: { children: ReactNode }) => {
  const { autenticado } = useContext(AuthContext);
  const { mostrarError, mostrarExito } = useContext(NavegacionContext);

  const [solicitudes, setSolicitudes] = useState<Solicitud[]>([]);
  const [solicitudSeleccionada, setSolicitudSeleccionada] =
    useState<Solicitud | null>(null);
  const [operaciones, setOperaciones] = useState<Operacion[]>([]);
  const [operacionSeleccionada, setOperacionSeleccionada] =
    useState<Operacion | null>(null);
  const [contratos, setContratos] = useState<Contrato[]>([]);
  const [contratoDetalle, setContratoDetalle] =
    useState<ContratoDetalleResponse | null>(null);
  const [pagos, setPagos] = useState<Pago[]>([]);
  const [reporteIngresos, setReporteIngresos] =
    useState<ReporteIngresos | null>(null);
  const [reporteDemanda, setReporteDemanda] = useState<ReporteDemandaItem[]>([]);
  const [reporteAgentes, setReporteAgentes] = useState<ReporteAgenteItem[]>([]);
  const [solicitudesActualizacion, setSolicitudesActualizacion] = useState<
    SolicitudActualizacion[]
  >([]);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    if (!autenticado) {
      setSolicitudes([]);
      setSolicitudSeleccionada(null);
      setOperaciones([]);
      setOperacionSeleccionada(null);
      setContratos([]);
      setContratoDetalle(null);
      setPagos([]);
      setReporteIngresos(null);
      setReporteDemanda([]);
      setReporteAgentes([]);
      setSolicitudesActualizacion([]);
    }
  }, [autenticado]);

  const cargarSolicitudes = useCallback(async () => {
    setCargando(true);
    try {
      const res = await api.get<Solicitud[]>("/solicitud");
      setSolicitudes(res.data);
    } catch (error) {
      mostrarError(extraerMensajeError(error));
    } finally {
      setCargando(false);
    }
  }, [mostrarError]);

  const crearSolicitud = useCallback(
    async (payload: SolicitudPayload): Promise<boolean> => {
      setCargando(true);
      try {
        await api.post<Solicitud>("/solicitud", payload);
        mostrarExito("Solicitud enviada correctamente.");
        await cargarSolicitudes();
        return true;
      } catch (error) {
        mostrarError(extraerMensajeError(error));
        return false;
      } finally {
        setCargando(false);
      }
    },
    [cargarSolicitudes, mostrarError, mostrarExito]
  );

  const actualizarEstadoSolicitud = useCallback(
    async (
      id: number,
      estado: Exclude<EstadoSolicitud, "pendiente">
    ): Promise<boolean> => {
      setCargando(true);
      try {
        const res = await api.put<{ mensaje: string }>(`/solicitud/${id}/estado`, {
          estado,
        });
        mostrarExito(res.data.mensaje || `Solicitud marcada como ${estado}.`);
        await cargarSolicitudes();
        return true;
      } catch (error) {
        mostrarError(extraerMensajeError(error));
        return false;
      } finally {
        setCargando(false);
      }
    },
    [cargarSolicitudes, mostrarError, mostrarExito]
  );

  const cargarOperaciones = useCallback(async () => {
    setCargando(true);
    try {
      const res = await api.get<Operacion[]>("/operacion");
      setOperaciones(res.data);
    } catch (error) {
      mostrarError(extraerMensajeError(error));
    } finally {
      setCargando(false);
    }
  }, [mostrarError]);

 const crearOperacion = useCallback(
  async (payload: OperacionPayload): Promise<boolean> => {
    setCargando(true);
    try {
      await api.post<Operacion>("/operacion", payload);
      mostrarExito("Operación creada y propiedad reservada.");
      await cargarOperaciones();
      await cargarSolicitudes();
      return true;
    } catch (error) {
      mostrarError(extraerMensajeError(error));
      return false;
    } finally {
      setCargando(false);
    }
  },
  [cargarOperaciones, cargarSolicitudes, mostrarError, mostrarExito]
);

 const cancelarOperacion = useCallback(
  async (id: number): Promise<boolean> => {
    setCargando(true);
    try {
      const res = await api.put<{ mensaje: string }>(
        `/operacion/${id}/cancelar`
      );
      mostrarExito(res.data.mensaje || "Operación cancelada.");
      await cargarOperaciones();
      await cargarSolicitudes();
      return true;
    } catch (error) {
      mostrarError(extraerMensajeError(error));
      return false;
    } finally {
      setCargando(false);
    }
  },
  [cargarOperaciones, cargarSolicitudes, mostrarError, mostrarExito]
);

  const cargarContratos = useCallback(async () => {
    setCargando(true);
    try {
      const res = await api.get<Contrato[]>("/contrato");
      setContratos(res.data);
    } catch (error) {
      mostrarError(extraerMensajeError(error));
    } finally {
      setCargando(false);
    }
  }, [mostrarError]);

  const cargarContratoDetalle = useCallback(
    async (id: number) => {
      setCargando(true);
      try {
        const res = await api.get<ContratoDetalleResponse>(`/contrato/${id}`);
        setContratoDetalle(res.data);
      } catch (error) {
        mostrarError(extraerMensajeError(error));
      } finally {
        setCargando(false);
      }
    },
    [mostrarError]
  );

  const crearContrato = useCallback(
    async (payload: ContratoPayload): Promise<boolean> => {
      setCargando(true);
      try {
        await api.post<Contrato>("/contrato", payload);
        mostrarExito("Contrato formalizado correctamente.");
        await cargarContratos();
        await cargarOperaciones();
        return true;
      } catch (error) {
        mostrarError(extraerMensajeError(error));
        return false;
      } finally {
        setCargando(false);
      }
    },
    [cargarContratos, cargarOperaciones, mostrarError, mostrarExito]
  );

  const finalizarContrato = useCallback(
    async (id: number): Promise<boolean> => {
      setCargando(true);
      try {
        const res = await api.put<FinalizarContratoResponse>(
          `/contrato/${id}/finalizar`
        );
        mostrarExito(res.data.mensaje || "Contrato finalizado.");
        await cargarContratos();
        return true;
      } catch (error) {
        mostrarError(extraerMensajeError(error));
        return false;
      } finally {
        setCargando(false);
      }
    },
    [cargarContratos, mostrarError, mostrarExito]
  );

  const cargarPagos = useCallback(async () => {
    setCargando(true);
    try {
      const res = await api.get<Pago[]>("/pago");
      setPagos(res.data);
    } catch (error) {
      mostrarError(extraerMensajeError(error));
    } finally {
      setCargando(false);
    }
  }, [mostrarError]);

  const crearPago = useCallback(
    async (payload: PagoPayload): Promise<boolean> => {
      setCargando(true);
      try {
        await api.post<Pago>("/pago", payload);
        mostrarExito("Cuota/pago registrado correctamente.");
        await cargarPagos();
        return true;
      } catch (error) {
        mostrarError(extraerMensajeError(error));
        return false;
      } finally {
        setCargando(false);
      }
    },
    [cargarPagos, mostrarError, mostrarExito]
  );

  const confirmarPago = useCallback(
    async (id: number, payload: ConfirmarPagoPayload): Promise<boolean> => {
      setCargando(true);
      try {
        const res = await api.put<{ mensaje: string; pago: Pago }>(
          `/pago/${id}/pagar`,
          payload
        );
        mostrarExito(res.data.mensaje || "Pago confirmado.");
        await cargarPagos();
        return true;
      } catch (error) {
        mostrarError(extraerMensajeError(error));
        return false;
      } finally {
        setCargando(false);
      }
    },
    [cargarPagos, mostrarError, mostrarExito]
  );

  const cargarReportes = useCallback(async () => {
    setCargando(true);
    try {
      const [ingresosRes, demandaRes, agentesRes] = await Promise.all([
        api.get<ReporteIngresos>("/reporte/ingresos"),
        api.get<ReporteDemandaItem[]>("/reporte/demanda"),
        api.get<ReporteAgenteItem[]>("/reporte/agentes"),
      ]);
      setReporteIngresos(ingresosRes.data);
      setReporteDemanda(demandaRes.data);
      setReporteAgentes(agentesRes.data);
    } catch (error) {
      mostrarError(extraerMensajeError(error));
    } finally {
      setCargando(false);
    }
  }, [mostrarError]);

  const cargarSolicitudesActualizacion = useCallback(async () => {
    setCargando(true);
    try {
      const res = await api.get<SolicitudActualizacion[]>(
        "/solicitud-actualizacion"
      );
      setSolicitudesActualizacion(res.data);
    } catch (error) {
      mostrarError(extraerMensajeError(error));
    } finally {
      setCargando(false);
    }
  }, [mostrarError]);

  const crearSolicitudActualizacion = useCallback(
    async (payload: SolicitudActualizacionPayload): Promise<boolean> => {
      setCargando(true);
      try {
        const res = await api.post<{
          mensaje: string;
          solicitud: SolicitudActualizacion;
        }>("/solicitud-actualizacion", payload);
        mostrarExito(res.data.mensaje || "Solicitud de actualización enviada.");
        await cargarSolicitudesActualizacion();
        return true;
      } catch (error) {
        mostrarError(extraerMensajeError(error));
        return false;
      } finally {
        setCargando(false);
      }
    },
    [cargarSolicitudesActualizacion, mostrarError, mostrarExito]
  );

  const responderSolicitudActualizacion = useCallback(
    async (
      id: number,
      payload: ResponderActualizacionPayload
    ): Promise<boolean> => {
      setCargando(true);
      try {
        const res = await api.put<{
          mensaje: string;
          solicitud: SolicitudActualizacion;
        }>(`/solicitud-actualizacion/${id}/estado`, payload);
        mostrarExito(res.data.mensaje || "Solicitud actualizada.");
        await cargarSolicitudesActualizacion();
        return true;
      } catch (error) {
        mostrarError(extraerMensajeError(error));
        return false;
      } finally {
        setCargando(false);
      }
    },
    [cargarSolicitudesActualizacion, mostrarError, mostrarExito]
  );

  return (
    <OperacionesContext.Provider
      value={{
        solicitudes,
        solicitudSeleccionada,
        operaciones,
        operacionSeleccionada,
        contratos,
        contratoDetalle,
        pagos,
        reporteIngresos,
        reporteDemanda,
        reporteAgentes,
        solicitudesActualizacion,
        cargando,
        seleccionarSolicitud: setSolicitudSeleccionada,
        seleccionarOperacion: setOperacionSeleccionada,
        cargarSolicitudes,
        crearSolicitud,
        actualizarEstadoSolicitud,
        cargarOperaciones,
        crearOperacion,
        cancelarOperacion,
        cargarContratos,
        cargarContratoDetalle,
        crearContrato,
        finalizarContrato,
        cargarPagos,
        crearPago,
        confirmarPago,
        cargarReportes,
        cargarSolicitudesActualizacion,
        crearSolicitudActualizacion,
        responderSolicitudActualizacion,
      }}
    >
      {children}
    </OperacionesContext.Provider>
  );
};
