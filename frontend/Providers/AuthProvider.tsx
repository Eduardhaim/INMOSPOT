import React, { ReactNode, useCallback, useContext, useEffect, useState } from "react";
import { AuthContext } from "../Contextos/AuthContext";
import { NavegacionContext } from "../Contextos/NavegacionContext";
import {
  LoginPayload,
  LoginResponse,
  RegistroPayload,
  RegistroResponse,
  Usuario,
} from "../Modelos/Usuario";
import api, {
  extraerMensajeError,
  setAuthToken,
  setUnauthorizedHandler,
} from "../service/Api";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const { reiniciarA, mostrarError, mostrarExito, limpiarBanner } =
    useContext(NavegacionContext);

  const [token, setToken] = useState<string | null>(null);
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [cargando, setCargando] = useState(false);

  const limpiarSesionLocal = useCallback(
    (mensaje?: string) => {
      setAuthToken(null);
      setToken(null);
      setUsuario(null);
      reiniciarA("login");
      if (mensaje) {
        mostrarError(mensaje);
      }
    },
    [reiniciarA, mostrarError]
  );

  useEffect(() => {
    setUnauthorizedHandler(() => {
      limpiarSesionLocal("Tu sesión expiró o no es válida. Inicia sesión nuevamente.");
    });
  }, [limpiarSesionLocal]);

  const login = useCallback(
    async (payload: LoginPayload): Promise<boolean> => {
      setCargando(true);
      limpiarBanner();
      try {
        const res = await api.post<LoginResponse>("/login", payload);
        setAuthToken(res.data.token);
        setToken(res.data.token);
        setUsuario(res.data.usuario);
        reiniciarA("propiedades");
        mostrarExito(res.data.mensaje || "Sesión iniciada correctamente.");
        return true;
      } catch (error) {
        mostrarError(extraerMensajeError(error));
        return false;
      } finally {
        setCargando(false);
      }
    },
    [limpiarBanner, mostrarError, mostrarExito, reiniciarA]
  );

  const registro = useCallback(
    async (payload: RegistroPayload): Promise<boolean> => {
      setCargando(true);
      limpiarBanner();
      try {
        const res = await api.post<RegistroResponse>("/registro", payload);
        mostrarExito(
          res.data.mensaje || "Cuenta creada. Ahora puedes iniciar sesión."
        );
        reiniciarA("login");
        return true;
      } catch (error) {
        mostrarError(extraerMensajeError(error));
        return false;
      } finally {
        setCargando(false);
      }
    },
    [limpiarBanner, mostrarError, mostrarExito, reiniciarA]
  );

  const cargarPerfil = useCallback(async () => {
    setCargando(true);
    try {
      const res = await api.get<Usuario>("/perfil");
      setUsuario(res.data);
    } catch (error) {
      mostrarError(extraerMensajeError(error));
    } finally {
      setCargando(false);
    }
  }, [mostrarError]);

  const logout = useCallback(async () => {
    setCargando(true);
    try {
      if (token) {
        await api.post("/logout", null);
      }
    } catch {
      // Si el token ya venció, igual limpiamos la sesión local.
    } finally {
      setAuthToken(null);
      setToken(null);
      setUsuario(null);
      setCargando(false);
      reiniciarA("login");
      mostrarExito("Sesión cerrada.");
    }
  }, [token, reiniciarA, mostrarExito]);

  return (
    <AuthContext.Provider
      value={{
        token,
        usuario,
        autenticado: Boolean(token && usuario),
        cargando,
        login,
        registro,
        cargarPerfil,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};