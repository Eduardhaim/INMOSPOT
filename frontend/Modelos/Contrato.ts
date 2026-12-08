import { Operacion } from "./Operacion";
import { EstadoPropiedad } from "./Propiedad";

export type EstadoContrato = "vigente" | "finalizado";

export interface Contrato {
  id: number;
  operacionId: number;
  fechaInicio: string;
  fechaFin: string | null;
  condiciones: string;
  estado: EstadoContrato;
}

export interface ContratoPayload {
  operacionId: number;
  fechaInicio: string;
  fechaFin?: string | null;
  condiciones: string;
}

export interface ContratoDetalleResponse {
  contrato: Contrato;
  operacion: Operacion;
}

export interface FinalizarContratoResponse {
  mensaje: string;
  contratoId: number;
  propiedadId: number;
  estadoContrato: EstadoContrato;
  estadoPropiedad: EstadoPropiedad;
}