import { createContext } from "react";
import { LoginPayload, RegistroPayload, Usuario } from "../Modelos/Usuario";

export interface AuthContextType {
  token: string | null;
  usuario: Usuario | null;
  autenticado: boolean;
  cargando: boolean;
  login: (payload: LoginPayload) => Promise<boolean>;
  registro: (payload: RegistroPayload) => Promise<boolean>;
  cargarPerfil: () => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType>({} as AuthContextType);