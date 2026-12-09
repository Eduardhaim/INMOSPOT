import { createContext } from "react";
import {
  Contrato,
  ContratoDetalleResponse,
  ContratoPayload,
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

export interface OperacionesContextType {
  solicitudes: Solicitud[];
  solicitudSeleccionada: Solicitud | null;
  operaciones: Operacion[];
  operacionSeleccionada: Operacion | null;
  contratos: Contrato[];
  contratoDetalle: ContratoDetalleResponse | null;
  pagos: Pago[];
  reporteIngresos: ReporteIngresos | null;
  reporteDemanda: ReporteDemandaItem[];
  reporteAgentes: ReporteAgenteItem[];
  solicitudesActualizacion: SolicitudActualizacion[];
  cargando: boolean;
  seleccionarSolicitud: (solicitud: Solicitud | null) => void;
  seleccionarOperacion: (operacion: Operacion | null) => void;
  cargarSolicitudes: () => Promise<void>;
  crearSolicitud: (payload: SolicitudPayload) => Promise<boolean>;
  actualizarEstadoSolicitud: (
    id: number,
    estado: Exclude<EstadoSolicitud, "pendiente">
  ) => Promise<boolean>;
  cargarOperaciones: () => Promise<void>;
  crearOperacion: (payload: OperacionPayload) => Promise<boolean>;
  cancelarOperacion: (id: number) => Promise<boolean>;
  cargarContratos: () => Promise<void>;
  cargarContratoDetalle: (id: number) => Promise<void>;
  crearContrato: (payload: ContratoPayload) => Promise<boolean>;
  finalizarContrato: (id: number) => Promise<boolean>;
  cargarPagos: () => Promise<void>;
  crearPago: (payload: PagoPayload) => Promise<boolean>;
  confirmarPago: (id: number, payload: ConfirmarPagoPayload) => Promise<boolean>;
  cargarReportes: () => Promise<void>;
  cargarSolicitudesActualizacion: () => Promise<void>;
  crearSolicitudActualizacion: (
    payload: SolicitudActualizacionPayload
  ) => Promise<boolean>;
  responderSolicitudActualizacion: (
    id: number,
    payload: ResponderActualizacionPayload
  ) => Promise<boolean>;
}

export const OperacionesContext = createContext<OperacionesContextType>(
  {} as OperacionesContextType
);