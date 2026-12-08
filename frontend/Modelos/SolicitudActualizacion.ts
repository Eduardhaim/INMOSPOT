export type EstadoSolicitudActualizacion = "pendiente" | "atendida" | "rechazada";

export interface SolicitudActualizacion {
  id: number;
  usuarioId: number;
  propiedadId: number;
  mensaje: string;
  fecha: string;
  estado: EstadoSolicitudActualizacion;
  respuesta?: string | null;
  agenteId?: number | null;
  fechaRespuesta?: string | null;
}

export interface SolicitudActualizacionPayload {
  propiedadId: number;
  mensaje: string;
}

export interface ResponderActualizacionPayload {
  estado: "atendida" | "rechazada";
  respuesta: string;
}