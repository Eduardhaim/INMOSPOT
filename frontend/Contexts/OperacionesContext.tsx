import { createContext } from "react";
import { Solicitud } from "../Modelos/Solicitud";
import { Operacion } from "../Modelos/Operacion";
import { Contrato } from "../Modelos/Contrato";
import { Pago } from "../Modelos/Pago";

export interface OperacionesContextType {
    solicitudes: Solicitud[];
    operaciones: Operacion[];
    contratos: Contrato[];
    pagos: Pago[];

    cargarSolicitudes: () => Promise<void>;
    cargarOperaciones: () => Promise<void>;
}

export const OperacionesContext = createContext<OperacionesContextType | null>(null);