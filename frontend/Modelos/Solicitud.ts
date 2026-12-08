import { EstadoPropiedad, FinalidadPropiedad } from "./Propiedad";

export type EstadoSolicitud = "pendiente" | "aceptada" | "rechazada" | "cancelada";

export interface SolicitudUsuarioResumen {
  id: number;
  nombre: string;
  apellido: string;
}

export interface SolicitudPropiedadResumen {
  id: number;
  titulo: string;
  precio: number | string;
  finalidad: FinalidadPropiedad;
  estado: EstadoPropiedad;
}

export interface Solicitud {
  id: number;
  propiedadId: number;
  usuarioId?: number;
  mensaje: string;
  estado: EstadoSolicitud;
  fecha?: string;
  usuario?: SolicitudUsuarioResumen;
  propiedad?: SolicitudPropiedadResumen;
}

export interface SolicitudPayload {
  propiedadId: number;
  mensaje: string;
}