import React, { useContext } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { ClientesContext } from "../../Contextos/ClientesContext";
import { NavegacionContext } from "../../Contextos/NavegacionContext";
import { PropiedadesContext } from "../../Contextos/PropiedadesContext";
import { Colores, EstilosGlobales } from "../../Tema";
import { EstadoVacio } from "../Comunes/EstadoVacio";

export const PropiedadesDeCliente = () => {
  const { propiedadesCliente } = useContext(ClientesContext);
  const { seleccionarPropiedad, cargarFotos } = useContext(PropiedadesContext);
  const { irA } = useContext(NavegacionContext);

  if (!propiedadesCliente) {
    return (
      <View style={styles.contenedor}>
        <EstadoVacio />
      </View>
    );
  }

  return (
    <View style={styles.contenedor}>
      <View style={EstilosGlobales.tarjeta}>
        <Text style={EstilosGlobales.tituloSeccion}>
          {propiedadesCliente.nombre} {propiedadesCliente.apellido}
        </Text>
        <Text style={EstilosGlobales.textoSecundario}>
          Cliente #{propiedadesCliente.clienteId} · Total de bienes:{" "}
          {propiedadesCliente.totalBienes}
        </Text>
      </View>

      {propiedadesCliente.propiedades.length === 0 ? (
        <EstadoVacio />
      ) : (
        propiedadesCliente.propiedades.map((prop) => (
          <View key={prop.id} style={EstilosGlobales.tarjeta}>
            <View style={styles.cabecera}>
              <Text style={styles.nombre}>{prop.titulo}</Text>
              <View style={EstilosGlobales.badge}>
                <Text style={EstilosGlobales.textoBadge}>{prop.estado}</Text>
              </View>
            </View>
            <Text style={EstilosGlobales.textoSecundario}>
              {prop.tipo} · {prop.finalidad} · Zona: {prop.zona}
            </Text>
            <Text style={styles.precio}>L. {prop.precio}</Text>

            <TouchableOpacity
              style={[EstilosGlobales.botonSecundario, styles.boton]}
              onPress={async () => {
                seleccionarPropiedad(prop, false);
                await cargarFotos(prop.id);
                irA("detallePropiedad");
              }}
            >
              <Text style={EstilosGlobales.textoBotonSecundario}>
                Ver detalle
              </Text>
            </TouchableOpacity>
          </View>
        ))
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    padding: 12,
    gap: 10,
  },
  cabecera: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  nombre: {
    fontSize: 15,
    fontWeight: "700",
    color: Colores.navy,
    flex: 1,
  },
  precio: {
    fontSize: 16,
    fontWeight: "700",
    color: Colores.teal,
  },
  boton: {
    alignSelf: "flex-start",
    marginTop: 6,
  },
});