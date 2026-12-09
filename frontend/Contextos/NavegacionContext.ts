import { createContext } from "react";
import {
  BannerEstadoData,
  ConfigModalConfirmacion,
  Pantalla,
} from "../Modelos/Navegacion";

export interface NavegacionContextType {
  pantallaActual: Pantalla;
  historial: Pantalla[];
  puedeVolver: boolean;
  banner: BannerEstadoData | null;
  modalConfirmacion: ConfigModalConfirmacion;
  irA: (pantalla: Pantalla) => void;
  volver: () => void;
  reiniciarA: (pantalla: Pantalla) => void;
  mostrarError: (texto: string) => void;
  mostrarExito: (texto: string) => void;
  mostrarInfo: (texto: string) => void;
  limpiarBanner: () => void;
  abrirConfirmacion: (
    titulo: string,
    mensaje: string,
    alConfirmar: () => unknown,
    textoConfirmar?: string
  ) => void;
  cerrarConfirmacion: () => void;
  confirmarAccion: () => Promise<void>;
}

export const NavegacionContext = createContext<NavegacionContextType>(
  {} as NavegacionContextType
);