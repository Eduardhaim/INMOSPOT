
import { FinalidadPropiedad } from "./Propiedad";

export type TipoOperacion = FinalidadPropiedad;
export type EstadoOperacion = "pendiente" | "finalizada" | "cancelada";

export interface Operacion {
  id: number;
  solicitudId: number;
  clienteId: number;
  propiedadId: number;
  agenteId: number;
  tipo: TipoOperacion;
  monto: number | string;
  fecha: string;
  estado: EstadoOperacion;

  clienteNombre?: string | null;
  propiedadTitulo?: string | null;
  agenteNombre?: string | null;
  titularNombre?: string | null;
}

export interface OperacionPayload {
  solicitudId: number;
  monto: number;
}
