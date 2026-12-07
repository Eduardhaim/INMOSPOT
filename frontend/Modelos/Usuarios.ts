export type Usuario = {
  id: number;
  nombre: string;
  apellido: string;
  correo: string;
  rol: string;
};

export type DatosSesion = {
  token: string;
  usuario: Usuario;
};