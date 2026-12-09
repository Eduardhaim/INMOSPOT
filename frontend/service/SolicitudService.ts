import api from "./Api";

export const obtenerSolicitudes = async (token : string) => {
return api.get("/solicitud", {
    headers: {
        Authorization: `Bearer ${token}`,
    },
})
}

export const obtenerSolicitudPorId = async (
  id: number,
  token: string
) => {
  return api.get(`/solicitud/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const crearSolicitud = async (
  propiedadId: number,
  mensaje: string,
  token: string
) => {
  return api.post(
    "/solicitud",
    {
      propiedadId,
      mensaje,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

export const actualizarEstadoSolicitud = async (
  id: number,
  estado: "aceptada" | "rechazada" | "cancelada",
  token: string
) => {
  return api.put(
    `/solicitud/${id}/estado`,
    {
      estado,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};