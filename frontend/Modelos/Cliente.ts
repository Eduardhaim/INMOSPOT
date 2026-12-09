
import { Propiedad } from "./Propiedad";
import { RolPublico } from "./Usuario";

export type TipoCliente = RolPublico;

export interface Cliente {
  id: number;
  nombre: string;
  apellido: string;
  telefono: string;
  correo: string;
  direccion: string | null;
  tipo: TipoCliente;
  usuarioId?: number | null;
}

export interface ClientePayload {
  nombre: string;
  apellido: string;
  telefono: string;
  correo: string;
  direccion: string | null;
  tipo: TipoCliente;
  usuarioId?: number | null;
}

export interface PropiedadesClienteResponse {
  clienteId: number;
  nombre: string;
  apellido: string;
  totalBienes: number;
  propiedades: Propiedad[];
}
