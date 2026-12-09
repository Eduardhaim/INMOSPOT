import React, { ReactNode, useCallback, useContext, useEffect, useState } from "react";
import { AuthContext } from "../Contextos/AuthContext";
import { NavegacionContext } from "../Contextos/NavegacionContext";
import { PropiedadesContext } from "../Contextos/PropiedadesContext";
import { Favorito } from "../Modelos/Favorito";
import {
  ArchivoImagenLocal,
  Fotografia,
  FotografiaResponse,
} from "../Modelos/Fotografia";
import {
  FiltrosPropiedad,
  Propiedad,
  PropiedadPayload,
} from "../Modelos/Propiedad";
import api, { extraerMensajeError, getAuthHeaders } from "../service/Api";

const filtrosIniciales: FiltrosPropiedad = {
  tipo: "todos",
  zona: "",
  precioMin: "",
  precioMax: "",
};

export const PropiedadesProvider = ({ children }: { children: ReactNode }) => {
  const { autenticado } = useContext(AuthContext);
  const { mostrarError, mostrarExito } = useContext(NavegacionContext);

  const [propiedades, setPropiedades] = useState<Propiedad[]>([]);
  const [propiedadSeleccionada, setPropiedadSeleccionada] =
    useState<Propiedad | null>(null);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [filtros, setFiltros] = useState<FiltrosPropiedad>(filtrosIniciales);
  const [fotos, setFotos] = useState<Fotografia[]>([]);
  const [favoritos, setFavoritos] = useState<Favorito[]>([]);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    if (!autenticado) {
      setPropiedades([]);
      setPropiedadSeleccionada(null);
      setModoEdicion(false);
      setFiltros(filtrosIniciales);
      setFotos([]);
      setFavoritos([]);
    }
  }, [autenticado]);

  const cargarPropiedades = useCallback(async () => {
    setCargando(true);
    try {
      const res = await api.get<Propiedad[]>("/propiedad");
      setPropiedades(res.data);
    } catch (error) {
      mostrarError(extraerMensajeError(error));
    } finally {
      setCargando(false);
    }
  }, [mostrarError]);

  const buscarPropiedades = useCallback(async () => {
    setCargando(true);
    try {
      const tipo = filtros.tipo || "todos";
      const zonaLimpia = filtros.zona.trim();
      const zonaParam = encodeURIComponent(zonaLimpia ? zonaLimpia : "todas");
      const params: Record<string, number> = {};

      if (filtros.precioMin.trim() !== "" && !Number.isNaN(Number(filtros.precioMin))) {
        params.precioMin = Number(filtros.precioMin);
      }
      if (filtros.precioMax.trim() !== "" && !Number.isNaN(Number(filtros.precioMax))) {
        params.precioMax = Number(filtros.precioMax);
      }

      const res = await api.get<Propiedad[]>(
        `/propiedad/buscar/${tipo}/${zonaParam}`,
        { params }
      );
      setPropiedades(res.data);
    } catch (error) {
      mostrarError(extraerMensajeError(error));
    } finally {
      setCargando(false);
    }
  }, [filtros, mostrarError]);

  const limpiarFiltros = useCallback(async () => {
    setFiltros(filtrosIniciales);
    await cargarPropiedades();
  }, [cargarPropiedades]);

  const cargarDetallePropiedad = useCallback(
    async (id: number) => {
      setCargando(true);
      try {
        const res = await api.get<Propiedad>(`/propiedad/${id}`);
        setPropiedadSeleccionada(res.data);
      } catch (error) {
        mostrarError(extraerMensajeError(error));
      } finally {
        setCargando(false);
      }
    },
    [mostrarError]
  );

  const seleccionarPropiedad = useCallback(
    (propiedad: Propiedad | null, editar = false) => {
      setPropiedadSeleccionada(propiedad);
      setModoEdicion(editar);
    },
    []
  );

  const crearPropiedad = useCallback(
    async (payload: PropiedadPayload): Promise<boolean> => {
      setCargando(true);
      try {
        await api.post<Propiedad>("/propiedad", payload);
        mostrarExito("Propiedad registrada correctamente.");
        await cargarPropiedades();
        return true;
      } catch (error) {
        mostrarError(extraerMensajeError(error));
        return false;
      } finally {
        setCargando(false);
      }
    },
    [cargarPropiedades, mostrarError, mostrarExito]
  );

  const actualizarPropiedad = useCallback(
    async (id: number, payload: PropiedadPayload): Promise<boolean> => {
      setCargando(true);
      try {
        const res = await api.put<{ mensaje: string }>(`/propiedad/${id}`, payload);
        mostrarExito(res.data.mensaje || "Propiedad actualizada.");
        await cargarPropiedades();
        await cargarDetallePropiedad(id);
        return true;
      } catch (error) {
        mostrarError(extraerMensajeError(error));
        return false;
      } finally {
        setCargando(false);
      }
    },
    [cargarDetallePropiedad, cargarPropiedades, mostrarError, mostrarExito]
  );

  const cambiarEstadoPropiedad = useCallback(
    async (id: number, estado: "disponible" | "reservada"): Promise<boolean> => {
      setCargando(true);
      try {
        const res = await api.put<{ mensaje: string }>(`/propiedad/${id}/estado`, {
          estado,
        });
        mostrarExito(res.data.mensaje || `Estado actualizado a ${estado}.`);
        await cargarDetallePropiedad(id);
        await cargarPropiedades();
        return true;
      } catch (error) {
        mostrarError(extraerMensajeError(error));
        return false;
      } finally {
        setCargando(false);
      }
    },
    [cargarDetallePropiedad, cargarPropiedades, mostrarError, mostrarExito]
  );

  const eliminarPropiedad = useCallback(
    async (id: number): Promise<boolean> => {
      setCargando(true);
      try {
        const res = await api.delete<{ mensaje: string }>(`/propiedad/${id}`);
        mostrarExito(res.data.mensaje || "Propiedad eliminada.");
        setPropiedadSeleccionada(null);
        setFotos([]);
        await cargarPropiedades();
        return true;
      } catch (error) {
        mostrarError(extraerMensajeError(error));
        return false;
      } finally {
        setCargando(false);
      }
    },
    [cargarPropiedades, mostrarError, mostrarExito]
  );

  const cargarFotos = useCallback(
    async (propiedadId: number) => {
      setCargando(true);
      try {
        const res = await api.get<Fotografia[]>(`/fotografia/${propiedadId}`);
        setFotos(res.data);
      } catch (error) {
        mostrarError(extraerMensajeError(error));
      } finally {
        setCargando(false);
      }
    },
    [mostrarError]
  );

  const agregarFotoUrl = useCallback(
    async (propiedadId: number, url: string): Promise<boolean> => {
      setCargando(true);
      try {
        const res = await api.post<FotografiaResponse>("/fotografia", {
          propiedadId,
          url,
        });
        mostrarExito(res.data.mensaje || "Fotografía agregada.");
        await cargarFotos(propiedadId);
        return true;
      } catch (error) {
        mostrarError(extraerMensajeError(error));
        return false;
      } finally {
        setCargando(false);
      }
    },
    [cargarFotos, mostrarError, mostrarExito]
  );

  const subirFotoArchivo = useCallback(
    async (propiedadId: number, archivo: ArchivoImagenLocal): Promise<boolean> => {
      setCargando(true);
      try {
        const form = new FormData();
        form.append("propiedadId", String(propiedadId));
        form.append("imagen", {
          uri: archivo.uri,
          name: archivo.name,
          type: archivo.type,
        } as unknown as Blob);

        const res = await api.post<FotografiaResponse>("/fotografia/subir", form, {
          headers: {
            ...getAuthHeaders(),
            "Content-Type": "multipart/form-data",
          },
        });
        mostrarExito(res.data.mensaje || "Imagen subida correctamente.");
        await cargarFotos(propiedadId);
        return true;
      } catch (error) {
        mostrarError(extraerMensajeError(error));
        return false;
      } finally {
        setCargando(false);
      }
    },
    [cargarFotos, mostrarError, mostrarExito]
  );

  const eliminarFoto = useCallback(
    async (fotoId: number, propiedadId: number): Promise<boolean> => {
      setCargando(true);
      try {
        const res = await api.delete<{ mensaje: string }>(`/fotografia/${fotoId}`);
        mostrarExito(res.data.mensaje || "Fotografía eliminada.");
        await cargarFotos(propiedadId);
        return true;
      } catch (error) {
        mostrarError(extraerMensajeError(error));
        return false;
      } finally {
        setCargando(false);
      }
    },
    [cargarFotos, mostrarError, mostrarExito]
  );

  const cargarFavoritos = useCallback(async () => {
    setCargando(true);
    try {
      const res = await api.get<Favorito[]>("/favorito");
      setFavoritos(res.data);
    } catch (error) {
      mostrarError(extraerMensajeError(error));
    } finally {
      setCargando(false);
    }
  }, [mostrarError]);

  const agregarFavorito = useCallback(
    async (propiedadId: number): Promise<boolean> => {
      setCargando(true);
      try {
        await api.post<Favorito>("/favorito", { propiedadId });
        mostrarExito("Propiedad agregada a favoritos.");
        await cargarFavoritos();
        return true;
      } catch (error) {
        mostrarError(extraerMensajeError(error));
        return false;
      } finally {
        setCargando(false);
      }
    },
    [cargarFavoritos, mostrarError, mostrarExito]
  );

  const eliminarFavorito = useCallback(
    async (favoritoId: number): Promise<boolean> => {
      setCargando(true);
      try {
        const res = await api.delete<{ mensaje: string }>(`/favorito/${favoritoId}`);
        mostrarExito(res.data.mensaje || "Favorito eliminado.");
        await cargarFavoritos();
        return true;
      } catch (error) {
        mostrarError(extraerMensajeError(error));
        return false;
      } finally {
        setCargando(false);
      }
    },
    [cargarFavoritos, mostrarError, mostrarExito]
  );

  return (
    <PropiedadesContext.Provider
      value={{
        propiedades,
        propiedadSeleccionada,
        modoEdicion,
        filtros,
        fotos,
        favoritos,
        cargando,
        setFiltros,
        limpiarFiltros,
        cargarPropiedades,
        buscarPropiedades,
        cargarDetallePropiedad,
        seleccionarPropiedad,
        crearPropiedad,
        actualizarPropiedad,
        cambiarEstadoPropiedad,
        eliminarPropiedad,
        cargarFotos,
        agregarFotoUrl,
        subirFotoArchivo,
        eliminarFoto,
        cargarFavoritos,
        agregarFavorito,
        eliminarFavorito,
      }}
    >
      {children}
    </PropiedadesContext.Provider>
  );
};