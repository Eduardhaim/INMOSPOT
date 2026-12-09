import React, { useContext } from "react";
import { StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";
import {
  SafeAreaProvider,
  SafeAreaView,
} from "react-native-safe-area-context";

import { ModalConfirmacion } from "./Componentes/Comunes/ModalConfirmacion";
import { AuthContext } from "./Contextos/AuthContext";
import { NavegacionContext } from "./Contextos/NavegacionContext";

import { ActualizacionesPage } from "./Pages/ActualizacionesPage";
import { ClientesPage } from "./Pages/ClientesPage";
import { ContratosPagosPage } from "./Pages/ContratosPagosPage";
import { DetalleClientePage } from "./Pages/DetalleClientePage";
import { DetallePropiedadPage } from "./Pages/DetallePropiedadPage";
import { FavoritosPage } from "./Pages/FavoritosPage";
import { FormularioPropiedadPage } from "./Pages/FormularioPropiedadPage";
import { LoginPage } from "./Pages/LoginPage";
import { OperacionesPage } from "./Pages/OperacionesPage";
import { PerfilPage } from "./Pages/PerfilPage";
import { PropiedadesPage } from "./Pages/PropiedadesPage";
import { RegistroPage } from "./Pages/RegistroPage";
import { ReportesPage } from "./Pages/ReportesPage";
import { SolicitudesPage } from "./Pages/SolicitudesPage";

import { AuthProvider } from "./Providers/AuthProvider";
import { ClientesProvider } from "./Providers/ClientesProvider";
import { NavegacionProvider } from "./Providers/NavegacionProvider";
import { OperacionesProvider } from "./Providers/OperacionesProvider";
import { PropiedadesProvider } from "./Providers/PropiedadesProvider";

import { Colores } from "./Tema";

const ContenidoApp = () => {
  const { autenticado } = useContext(AuthContext);
  const { pantallaActual } = useContext(NavegacionContext);

  const renderPantalla = () => {
    if (!autenticado) {
      return pantallaActual === "registro" ? (
        <RegistroPage />
      ) : (
        <LoginPage />
      );
    }

    switch (pantallaActual) {
      case "perfil":
        return <PerfilPage />;

      case "clientes":
        return <ClientesPage />;

      case "detalleCliente":
        return <DetalleClientePage />;

      case "propiedades":
        return <PropiedadesPage />;

      case "detallePropiedad":
        return <DetallePropiedadPage />;

      case "formularioPropiedad":
        return <FormularioPropiedadPage />;

      case "favoritos":
        return <FavoritosPage />;

      case "solicitudes":
        return <SolicitudesPage />;

      case "operaciones":
        return <OperacionesPage />;

      case "contratosPagos":
        return <ContratosPagosPage />;

      case "reportes":
        return <ReportesPage />;

      case "actualizaciones":
        return <ActualizacionesPage />;

      default:
        return <PropiedadesPage />;
    }
  };

  return (
    <SafeAreaView
      style={styles.contenedor}
      edges={["top", "bottom", "left", "right"]}
    >
      <StatusBar style="dark" />

      {renderPantalla()}

      <ModalConfirmacion />
    </SafeAreaView>
  );
};

export default function App() {
  return (
    <SafeAreaProvider>
      <NavegacionProvider>
        <AuthProvider>
          <ClientesProvider>
            <PropiedadesProvider>
              <OperacionesProvider>
                <ContenidoApp />
              </OperacionesProvider>
            </PropiedadesProvider>
          </ClientesProvider>
        </AuthProvider>
      </NavegacionProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: Colores.beige,
  },
});
