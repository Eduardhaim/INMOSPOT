import api from "./Api";

export const obtenerContratos = async (
  token: string
) => {
  return api.get("/contrato", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const obtenerContratoPorId = async (
  id: number,
  token: string
) => {
  return api.get(`/contrato/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const crearContrato = async (
  operacionId: number,
  fechaInicio: string,
  fechaFin: string | null,
  condiciones: string,
  token: string
) => {
  return api.post(
    "/contrato",
    {
      operacionId,
      fechaInicio,
      fechaFin,
      condiciones,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

export const finalizarContrato = async (
  id: number,
  token: string
) => {
  return api.put(
    `/contrato/${id}/finalizar`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};