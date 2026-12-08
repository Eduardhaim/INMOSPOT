import { createContext } from "react";
import { Usuario } from "../Modelos/Usuarios";

export interface AuthContextType {
  token: string | null;
  usuario: Usuario | null;
  setToken: (token: string | null) => void;
  setUsuario: (usuario: Usuario | null) => void;
}

export const AuthContext =
  createContext<AuthContextType | null>(null);