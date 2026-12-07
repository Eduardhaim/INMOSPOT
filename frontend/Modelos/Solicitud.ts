export interface Solicitud {
    id: number;
    usuarioId: number;
    propiedadId: number;
    mensaje: string;
    fecha: string;
    estado:
        | "pendiente"
        | "aceptada"
        | "rechazada"
        | "cancelada";
}