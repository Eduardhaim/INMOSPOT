import { EstadoPropiedad, FinalidadPropiedad, TipoPropiedad } from "./Propiedad";

export interface ReporteIngresos {
  ingresosVentas: number | string;
  ingresosAlquileres: number | string;
  ingresosTotales: number | string;
  pagosPendientes: number | string;
  pagosVencidos: number | string;
  cantidadPagos: number;
}

export interface ReporteDemandaItem {
  propiedadId: number;
  titulo: string;
  tipo: TipoPropiedad;
  finalidad: FinalidadPropiedad;
  zona: string;
  estado: EstadoPropiedad;
  totalSolicitudes: number;
  totalInteresados: number;
}

export interface ReporteAgenteItem {
  agenteId: number;
  nombre: string;
  apellido: string;
  ventas: number;
  alquileres: number;
  operacionesFinalizadas: number;
  operacionesPendientes: number;
  operacionesCanceladas: number;
  totalOperaciones: number;
}