import api from "./Api";

export const obtenerPagos = async (token: string) => {
  return api.get("/pago", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};