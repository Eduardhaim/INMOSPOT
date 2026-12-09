import React, { ReactNode, useCallback, useState } from "react";
import { NavegacionContext } from "../Contextos/NavegacionContext";
import {
  BannerEstadoData,
  ConfigModalConfirmacion,
  Pantalla,
} from "../Modelos/Navegacion";

const modalInicial: ConfigModalConfirmacion = {
  visible: false,
  titulo: "",
  mensaje: "",
  textoConfirmar: "Confirmar",
  alConfirmar: null,
};

export const NavegacionProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [pantallaActual, setPantallaActual] =
    useState<Pantalla>("login");

  const [historial, setHistorial] = useState<Pantalla[]>([]);

  const [banner, setBanner] =
    useState<BannerEstadoData | null>(null);

  const [modalConfirmacion, setModalConfirmacion] =
    useState<ConfigModalConfirmacion>(modalInicial);

  const irA = useCallback(
    (pantalla: Pantalla) => {
      if (pantalla === pantallaActual) return;

      setBanner(null);
      setHistorial((prev) => [...prev, pantallaActual]);
      setPantallaActual(pantalla);
    },
    [pantallaActual]
  );

  const volver = useCallback(() => {
    setBanner(null);

    setHistorial((prev) => {
      if (prev.length === 0) return prev;

      const anterior = prev[prev.length - 1];

      setPantallaActual(anterior);

      return prev.slice(0, -1);
    });
  }, []);

  const reiniciarA = useCallback((pantalla: Pantalla) => {
    setHistorial([]);
    setPantallaActual(pantalla);
  }, []);

  const mostrarError = useCallback((texto: string) => {
    setBanner({ tipo: "error", texto });
  }, []);

  const mostrarExito = useCallback((texto: string) => {
    setBanner({ tipo: "exito", texto });
  }, []);

  const mostrarInfo = useCallback((texto: string) => {
    setBanner({ tipo: "info", texto });
  }, []);

  const limpiarBanner = useCallback(() => {
    setBanner(null);
  }, []);

  const abrirConfirmacion = useCallback(
    (
      titulo: string,
      mensaje: string,
      alConfirmar: () => unknown,
      textoConfirmar = "Confirmar"
    ) => {
      setModalConfirmacion({
        visible: true,
        titulo,
        mensaje,
        textoConfirmar,
        alConfirmar,
      });
    },
    []
  );

  const cerrarConfirmacion = useCallback(() => {
    setModalConfirmacion(modalInicial);
  }, []);

  const confirmarAccion = useCallback(async () => {
    const accion = modalConfirmacion.alConfirmar;

    setModalConfirmacion(modalInicial);

    if (accion) {
      await accion();
    }
  }, [modalConfirmacion.alConfirmar]);

  return (
    <NavegacionContext.Provider
      value={{
        pantallaActual,
        historial,
        puedeVolver: historial.length > 0,
        banner,
        modalConfirmacion,
        irA,
        volver,
        reiniciarA,
        mostrarError,
        mostrarExito,
        mostrarInfo,
        limpiarBanner,
        abrirConfirmacion,
        cerrarConfirmacion,
        confirmarAccion,
      }}
    >
      {children}
    </NavegacionContext.Provider>
  );
};
