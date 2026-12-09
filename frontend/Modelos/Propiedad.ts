export type TipoPropiedad = "casa" | "apartamento" | "terreno" | "local";
export type FinalidadPropiedad = "venta" | "alquiler";
export type EstadoPropiedad = "disponible" | "reservada" | "vendida" | "alquilada";

export interface Propiedad {
  id: number;
  titulo: string;
  descripcion: string;
  tipo: TipoPropiedad;
  finalidad: FinalidadPropiedad;
  precio: number | string;
  ubicacion: string;
  zona: string;
  caracteristicas: string;
  estado: EstadoPropiedad;
  clienteId: number;
  usuarioId?: number;
  titularNombre?: string | null;
}

export interface PropiedadPayload {
  titulo: string;
  descripcion: string;
  tipo: TipoPropiedad;
  finalidad: FinalidadPropiedad;
  precio: number;
  ubicacion: string;
  zona: string;
  caracteristicas: string;
  clienteId?: number;
}

export interface FiltrosPropiedad {
  tipo: TipoPropiedad | "todos";
  zona: string;
  precioMin: string;
  precioMax: string;
}