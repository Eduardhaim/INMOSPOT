export interface Pago {
    id: number;
    contratoId: number;
    monto: number;
    fechaVencimiento: string;
    fechaPago: string | null;
    metodoPago: string | null;
    observacion: string | null;
    estado:
        | "pendiente"
        | "vencido"
        | "pagado";
}