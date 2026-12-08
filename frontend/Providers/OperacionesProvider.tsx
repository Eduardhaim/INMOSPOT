    import { useState } from "react";
import { OperacionesContext } from "../Contexts/OperacionesContext";
import { Solicitud } from "../Modelos/Solicitud";
import { Operacion } from "../Modelos/Operacion";
import { Contrato } from "../Modelos/Contrato";
import { Pago } from "../Modelos/Pago";
import { obtenerSolicitudes } from "../service/SolicitudService";

export function OperacionesProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const [solicitudes] = useState<Solicitud[]>([]);
    const [operaciones] = useState<Operacion[]>([]);
    const [contratos] = useState<Contrato[]>([]);
    const [pagos] = useState<Pago[]>([]);
    const cargarSolicitudes = async () => {
        console.log('Pendiente integrar con AuthContext');
    };

    return (
        <OperacionesContext.Provider
            value={{
                solicitudes,
                operaciones,
                contratos,
                pagos,
                cargarSolicitudes,
            }}
        >
            {children}
        </OperacionesContext.Provider>
    );
}