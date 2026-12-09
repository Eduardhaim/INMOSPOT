import React, { useContext } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { AuthContext } from "../../Contextos/AuthContext";
import { NavegacionContext } from "../../Contextos/NavegacionContext";
import { PropiedadesContext } from "../../Contextos/PropiedadesContext";
import { Colores, EstilosGlobales } from "../../Tema";

export const DetallePropiedadCard = () => {
  const { usuario } = useContext(AuthContext);
  const {
    propiedadSeleccionada,
    fotos,
    seleccionarPropiedad,
    cambiarEstadoPropiedad,
    eliminarPropiedad,
  } = useContext(PropiedadesContext);
  const { irA, volver, abrirConfirmacion, mostrarError } =
    useContext(NavegacionContext);

  if (!propiedadSeleccionada) {
    return (
      <View style={[EstilosGlobales.tarjeta, styles.contenedor]}>
        <Text style={EstilosGlobales.textoSecundario}>
          No hay propiedad seleccionada.
        </Text>
      </View>
    );
  }

  const prop = propiedadSeleccionada;
  const esAgente = usuario?.rol === "agente";
  const esTitular =
    usuario?.rol === "propietario" || usuario?.rol === "vendedor";
  const esInteresado =
    usuario?.rol === "comprador" || usuario?.rol === "arrendatario";
  const estaDisponible = prop.estado === "disponible";

  const confirmarEliminacion = () => {
    if (fotos.length > 0) {
      mostrarError("Elimina primero las fotografías antes de borrar la propiedad.");
      return;
    }
    abrirConfirmacion(
      "Eliminar propiedad",
      `¿Deseas eliminar "${prop.titulo}"? Solo se permite si está disponible y sin relaciones activas.`,
      async () => {
        const ok = await eliminarPropiedad(prop.id);
        if (ok) volver();
      },
      "Eliminar"
    );
  };

  return (
    <View style={[EstilosGlobales.tarjeta, styles.contenedor]}>
      <View style={styles.cabecera}>
        <Text style={styles.titulo}>
          #{prop.id} · {prop.titulo}
        </Text>
        <View style={EstilosGlobales.badge}>
          <Text style={EstilosGlobales.textoBadge}>{prop.estado}</Text>
        </View>
      </View>

      <Text style={styles.precio}>L. {prop.precio}</Text>

      <View style={styles.separador} />

      <Text style={EstilosGlobales.texto}>
        <Text style={styles.clave}>Tipo y finalidad: </Text>
        {prop.tipo} · {prop.finalidad}
      </Text>
      <Text style={EstilosGlobales.texto}>
        <Text style={styles.clave}>Ubicación: </Text>
        {prop.zona}, {prop.ubicacion}
      </Text>
      <Text style={EstilosGlobales.texto}>
        <Text style={styles.clave}>Descripción: </Text>
        {prop.descripcion}
      </Text>
      <Text style={EstilosGlobales.texto}>
        <Text style={styles.clave}>Características: </Text>
        {prop.caracteristicas}
      </Text>
      {(esAgente || esTitular) && (
        <Text style={EstilosGlobales.textoSecundario}>
          Titular: {prop.titularNombre ?? "No disponible"}
        </Text>
      )}

      <View style={styles.acciones}>
        {(esAgente || esTitular) && estaDisponible && (
          <TouchableOpacity
            style={EstilosGlobales.botonSuave}
            onPress={() => {
              seleccionarPropiedad(prop, true);
              irA("formularioPropiedad");
            }}
          >
            <Text style={EstilosGlobales.textoBotonSuave}>Editar</Text>
          </TouchableOpacity>
        )}

        {(esAgente || esTitular) && estaDisponible && (
          <TouchableOpacity
            style={EstilosGlobales.botonPeligro}
            onPress={confirmarEliminacion}
          >
            <Text style={EstilosGlobales.textoBotonPeligro}>Eliminar</Text>
          </TouchableOpacity>
        )}

        {esAgente && prop.estado === "disponible" && (
          <TouchableOpacity
            style={EstilosGlobales.botonSecundario}
            onPress={() => cambiarEstadoPropiedad(prop.id, "reservada")}
          >
            <Text style={EstilosGlobales.textoBotonSecundario}>
              Reservar manualmente
            </Text>
          </TouchableOpacity>
        )}

        {esAgente && prop.estado === "reservada" && (
          <TouchableOpacity
            style={EstilosGlobales.botonSecundario}
            onPress={() => cambiarEstadoPropiedad(prop.id, "disponible")}
          >
            <Text style={EstilosGlobales.textoBotonSecundario}>
              Liberar reserva
            </Text>
          </TouchableOpacity>
        )}

        {esInteresado && estaDisponible && (
          <TouchableOpacity
            style={EstilosGlobales.botonPrimario}
            onPress={() => irA("solicitudes")}
          >
            <Text style={EstilosGlobales.textoBotonPrimario}>
              Solicitar esta propiedad
            </Text>
          </TouchableOpacity>
        )}

        {esTitular && (
          <TouchableOpacity
            style={EstilosGlobales.botonSecundario}
            onPress={() => irA("actualizaciones")}
          >
            <Text style={EstilosGlobales.textoBotonSecundario}>
              Solicitar actualización
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    margin: 12,
    gap: 6,
  },
  cabecera: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
  },
  titulo: {
    fontSize: 18,
    fontWeight: "700",
    color: Colores.navy,
    flex: 1,
  },
  precio: {
    fontSize: 20,
    fontWeight: "800",
    color: Colores.teal,
  },
  separador: {
    height: 1,
    backgroundColor: Colores.bordeSuave,
    marginVertical: 6,
  },
  clave: {
    fontWeight: "700",
    color: Colores.navy,
  },
  acciones: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 10,
  },
});