import api from "./Api";

export const iniciarSesion = async (
  correo: string,
  contrasena: string
) => {
  return api.post("/login", {
    correo,
    contrasena,
  });
};