import { createContext } from "react";
import {
  Cliente,
  ClientePayload,
  PropiedadesClienteResponse,
} from "../Modelos/Cliente";
import { Usuario } from "../Modelos/Usuario";

export interface ClientesContextType {
  clientes: Cliente[];
  usuariosNoAgentes: Usuario[];
  clienteSeleccionado: Cliente | null;
  propiedadesCliente: PropiedadesClienteResponse | null;
  usuarioIdForm: number | null;
  cargando: boolean;
  setUsuarioIdForm: (id: number | null) => void;
  cargarClientes: () => Promise<void>;
  cargarUsuarios: () => Promise<void>;
  seleccionarCliente: (cliente: Cliente | null) => void;
  crearCliente: (payload: ClientePayload) => Promise<boolean>;
  actualizarCliente: (id: number, payload: ClientePayload) => Promise<boolean>;
  eliminarCliente: (id: number) => Promise<boolean>;
  cargarPropiedadesCliente: (clienteId: number) => Promise<void>;
}

export const ClientesContext = createContext<ClientesContextType>(
  {} as ClientesContextType
);