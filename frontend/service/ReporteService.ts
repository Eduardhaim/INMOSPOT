import api from "./Api";

export const obtenerReporteIngresos = async (
  token: string
) => {
  return api.get("/reporte/ingresos", {
    headers: {  
      Authorization: `Bearer ${token}`,
    },
  });
};

export const obtenerReporteDemanda = async (
  token: string
) => {
  return api.get("/reporte/demanda", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const obtenerReporteAgentes = async (
  token: string
) => {
  return api.get("/reporte/agentes", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};