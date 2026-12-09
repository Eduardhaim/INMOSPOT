import api from "./Api";

export const obtenerPagos = async (
  token: string
) => {
  return api.get("/pago", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const obtenerPagoPorId = async (
  id: number,
  token: string
) => {
  return api.get(`/pago/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const crearPago = async (
  contratoId: number,
  monto: number,
  fechaVencimiento: string,
  observacion: string,
  token: string
) => {
  return api.post(
    "/pago",
    {
      contratoId,
      monto,
      fechaVencimiento,
      observacion,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

export const confirmarPago = async (
  id: number,
  metodoPago: string,
  observacion: string,
  token: string
) => {
  return api.put(
    `/pago/${id}/pagar`,
    {
      metodoPago,
      observacion,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};