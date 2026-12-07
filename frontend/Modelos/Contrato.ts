export interface Contrato {
    id: number;
    operacionId: number;
    fechaInicio: string;
    fechaFin: string | null;
    condiciones: string;
    fechaRegistro: string;
    estado:
        | "vigente"
        | "finalizado";
}