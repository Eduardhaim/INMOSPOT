export type MetodoPago = "efectivo" | "transferencia" | "tarjeta" | "cheque";
export type EstadoPago = "pagado" | "vencido" | "pendiente";

export interface Pago {
  id: number;
  contratoId: number;
  monto: number | string;
  fechaVencimiento: string;
  fechaPago?: string | null;
  metodoPago?: MetodoPago | null;
  observacion?: string | null;
  estado: EstadoPago;
}

export interface PagoPayload {
  contratoId: number;
  monto: number;
  fechaVencimiento: string;
  observacion?: string;
}

export interface ConfirmarPagoPayload {
  metodoPago: MetodoPago;
  observacion?: string;
}