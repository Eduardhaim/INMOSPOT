import api from "./Api";

export const obtenerOperaciones = async (token: string) => {
    return api.get("/operacion", {
        headers: {
            Authorization: `Bearer ${token}`,
        }
    })
}