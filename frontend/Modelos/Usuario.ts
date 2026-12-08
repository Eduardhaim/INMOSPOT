export type RolUsuario =
  | "agente"
  | "comprador"
  | "vendedor"
  | "arrendatario"
  | "propietario";

export type RolPublico = Exclude<RolUsuario, "agente">;

export interface Usuario {
  id: number;
  nombre: string;
  apellido: string;
  correo: string;
  rol: RolUsuario;
  clienteId?: number | null;
}

export interface LoginPayload {
  correo: string;
  contrasena: string;
}

export interface LoginResponse {
  mensaje: string;
  token: string;
  usuario: Usuario;
}

export interface RegistroPayload {
  nombre: string;
  apellido: string;
  correo: string;
  contrasena: string;
  rol: RolPublico;
}

export interface RegistroResponse {
  mensaje: string;
  id: number;
}