import React, { ReactNode, useCallback, useContext, useEffect, useState } from "react";
import { AuthContext } from "../Contextos/AuthContext";
import { ClientesContext } from "../Contextos/ClientesContext";
import { NavegacionContext } from "../Contextos/NavegacionContext";
import {
  Cliente,
  ClientePayload,
  PropiedadesClienteResponse,
} from "../Modelos/Cliente";
import { Usuario } from "../Modelos/Usuario";
import api, { extraerMensajeError } from "../service/Api";

export const ClientesProvider = ({ children }: { children: ReactNode }) => {
  const { autenticado } = useContext(AuthContext);
  const { mostrarError, mostrarExito } = useContext(NavegacionContext);

  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [usuariosNoAgentes, setUsuariosNoAgentes] = useState<Usuario[]>([]);
  const [clienteSeleccionado, setClienteSeleccionado] = useState<Cliente | null>(
    null
  );
  const [propiedadesCliente, setPropiedadesCliente] =
    useState<PropiedadesClienteResponse | null>(null);
  const [usuarioIdForm, setUsuarioIdForm] = useState<number | null>(null);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    if (!autenticado) {
      setClientes([]);
      setUsuariosNoAgentes([]);
      setClienteSeleccionado(null);
      setPropiedadesCliente(null);
      setUsuarioIdForm(null);
    }
  }, [autenticado]);

  const cargarClientes = useCallback(async () => {
    setCargando(true);
    try {
      const res = await api.get<Cliente[]>("/cliente");
      setClientes(res.data);
    } catch (error) {
      mostrarError(extraerMensajeError(error));
    } finally {
      setCargando(false);
    }
  }, [mostrarError]);

  const cargarUsuarios = useCallback(async () => {
    setCargando(true);
    try {
      const res = await api.get<Usuario[]>("/usuario");
      setUsuariosNoAgentes(res.data);
    } catch (error) {
      mostrarError(extraerMensajeError(error));
    } finally {
      setCargando(false);
    }
  }, [mostrarError]);

  const seleccionarCliente = useCallback((cliente: Cliente | null) => {
    setClienteSeleccionado(cliente);
  }, []);

  const crearCliente = useCallback(
    async (payload: ClientePayload): Promise<boolean> => {
      setCargando(true);
      try {
        await api.post<Cliente>("/cliente", payload);
        mostrarExito("Cliente registrado correctamente.");
        await cargarClientes();
        await cargarUsuarios();
        return true;
      } catch (error) {
        mostrarError(extraerMensajeError(error));
        return false;
      } finally {
        setCargando(false);
      }
    },
    [cargarClientes, cargarUsuarios, mostrarError, mostrarExito]
  );

  const actualizarCliente = useCallback(
    async (id: number, payload: ClientePayload): Promise<boolean> => {
      setCargando(true);
      try {
        const res = await api.put<{ mensaje: string }>(`/cliente/${id}`, payload);
        mostrarExito(res.data.mensaje || "Cliente actualizado.");
        await cargarClientes();
        await cargarUsuarios();
        return true;
      } catch (error) {
        mostrarError(extraerMensajeError(error));
        return false;
      } finally {
        setCargando(false);
      }
    },
    [cargarClientes, cargarUsuarios, mostrarError, mostrarExito]
  );

  const eliminarCliente = useCallback(
    async (id: number): Promise<boolean> => {
      setCargando(true);
      try {
        const res = await api.delete<{ mensaje: string }>(`/cliente/${id}`);
        mostrarExito(res.data.mensaje || "Cliente eliminado.");
        setClienteSeleccionado(null);
        await cargarClientes();
        await cargarUsuarios();
        return true;
      } catch (error) {
        mostrarError(extraerMensajeError(error));
        return false;
      } finally {
        setCargando(false);
      }
    },
    [cargarClientes, cargarUsuarios, mostrarError, mostrarExito]
  );

  const cargarPropiedadesCliente = useCallback(
    async (clienteId: number) => {
      setCargando(true);
      try {
        const res = await api.get<PropiedadesClienteResponse>(
          `/cliente/${clienteId}/propiedades`
        );
        setPropiedadesCliente(res.data);
      } catch (error) {
        mostrarError(extraerMensajeError(error));
      } finally {
        setCargando(false);
      }
    },
    [mostrarError]
  );

  return (
    <ClientesContext.Provider
      value={{
        clientes,
        usuariosNoAgentes,
        clienteSeleccionado,
        propiedadesCliente,
        usuarioIdForm,
        cargando,
        setUsuarioIdForm,
        cargarClientes,
        cargarUsuarios,
        seleccionarCliente,
        crearCliente,
        actualizarCliente,
        eliminarCliente,
        cargarPropiedadesCliente,
      }}
    >
      {children}
    </ClientesContext.Provider>
  );
};