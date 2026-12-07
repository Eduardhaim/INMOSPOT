export interface Operacion {
    id: number;
    solicitudId: number;
    clienteId: number;
    propiedadId: number;
    agenteId: number;
    tipo: "venta" | "alquiler";
    monto: number;
    fecha: string;
    estado:
        | "pendiente"
        | "finalizada"
        | "cancelada";
}