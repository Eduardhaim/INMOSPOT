import axios, { AxiosError } from "axios";

const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
});

let tokenActual: string | null = null;
let onUnauthorized: (() => void) | null = null;

export const setAuthToken = (token: string | null) => {
  tokenActual = token;
};

export const getAuthToken = (): string | null => tokenActual;

export const getAuthHeaders = (): Record<string, string> => {
  return tokenActual ? { Authorization: `Bearer ${tokenActual}` } : {};
};

export const setUnauthorizedHandler = (handler: () => void) => {
  onUnauthorized = handler;
};

api.interceptors.request.use((config) => {
  if (tokenActual) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${tokenActual}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ mensaje?: string; error?: string }>) => {
    const url = error.config?.url ?? "";
    const esRutaPublica = url.includes("/login") || url.includes("/registro");

    if (error.response?.status === 401 && !esRutaPublica && onUnauthorized) {
      onUnauthorized();
    }
    return Promise.reject(error);
  }
);

export const extraerMensajeError = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return "Error de red: verifica la IP en .env, tu Wi-Fi y que Express esté encendido.";
    }
    const data = error.response.data as { mensaje?: string; error?: string } | undefined;
    if (data?.mensaje) return data.mensaje;
    if (data?.error) return data.error;
    return `Error ${error.response.status}: no se pudo completar la operación.`;
  }
  if (error instanceof Error) return error.message;
  return "Ocurrió un error inesperado.";
};

export default api;
