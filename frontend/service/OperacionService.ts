import api from "./Api";

export const obtenerOperaciones = async (
  token: string
) => {
  return api.get("/operacion", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const obtenerOperacionPorId = async (
  id: number,
  token: string
) => {
  return api.get(`/operacion/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const crearOperacion = async (
  solicitudId: number,
  monto: number,
  token: string
) => {
  return api.post(
    "/operacion",
    {
      solicitudId,
      monto,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

export const cancelarOperacion = async (
  id: number,
  token: string
) => {
  return api.put(
    `/operacion/${id}/cancelar`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};