import api from "./Api";

export const obtenerContratos = async (token: string) => {
  return api.get("/contrato", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};