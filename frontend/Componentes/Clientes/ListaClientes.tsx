import React, { useContext, useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { ClientesContext } from "../../Contextos/ClientesContext";
import { NavegacionContext } from "../../Contextos/NavegacionContext";
import { Colores, EstilosGlobales } from "../../Tema";
import { EstadoVacio } from "../Comunes/EstadoVacio";

export const ListaClientes = ({
  onEditar,
}: {
  onEditar: () => void;
}) => {
  const {
    clientes,
    cargarClientes,
    seleccionarCliente,
    eliminarCliente,
    cargarPropiedadesCliente,
  } = useContext(ClientesContext);
  const { irA, abrirConfirmacion } = useContext(NavegacionContext);

  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    cargarClientes();
  }, [cargarClientes]);

  const filtrados = clientes.filter((c) => {
    const texto = `${c.nombre} ${c.apellido} ${c.correo} ${c.tipo}`.toLowerCase();
    return texto.includes(busqueda.trim().toLowerCase());
  });

  return (
    <View style={styles.contenedor}>
      <Text style={EstilosGlobales.tituloSeccion}>
        Clientes registrados ({filtrados.length})
      </Text>

      <TextInput
        style={EstilosGlobales.input}
        placeholder="Buscar por nombre, correo o tipo..."
        placeholderTextColor={Colores.textoSecundario}
        value={busqueda}
        onChangeText={setBusqueda}
      />

      {filtrados.length === 0 ? (
        <EstadoVacio />
      ) : (
        filtrados.map((cliente) => (
          <View key={cliente.id} style={EstilosGlobales.tarjeta}>
            <View style={styles.cabecera}>
              <Text style={styles.nombre}>
                #{cliente.id} · {cliente.nombre} {cliente.apellido}
              </Text>
              <View style={EstilosGlobales.badge}>
                <Text style={EstilosGlobales.textoBadge}>{cliente.tipo}</Text>
              </View>
            </View>

            <Text style={EstilosGlobales.textoSecundario}>
              Tel: {cliente.telefono} · {cliente.correo}
            </Text>
            <Text style={EstilosGlobales.textoSecundario}>
              Dirección: {cliente.direccion}
            </Text>
            <Text style={styles.vinculo}>
              Usuario vinculado:{" "}
              {cliente.usuarioId ? `#${cliente.usuarioId}` : "Sin vincular"}
            </Text>

            <View style={styles.acciones}>
              <TouchableOpacity
                style={EstilosGlobales.botonSuave}
                onPress={() => {
  seleccionarCliente(cliente);
  onEditar();
}}
              >
                <Text style={EstilosGlobales.textoBotonSuave}>Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={EstilosGlobales.botonSecundario}
                onPress={async () => {
                  seleccionarCliente(cliente);
                  await cargarPropiedadesCliente(cliente.id);
                  irA("detalleCliente");
                }}
              >
                <Text style={EstilosGlobales.textoBotonSecundario}>
                  Propiedades
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={EstilosGlobales.botonPeligro}
                onPress={() =>
                  abrirConfirmacion(
                    "Eliminar cliente",
                    `¿Deseas eliminar a ${cliente.nombre} ${cliente.apellido}?`,
                    () => eliminarCliente(cliente.id),
                    "Eliminar"
                  )
                }
              >
                <Text style={EstilosGlobales.textoBotonPeligro}>Eliminar</Text>
              </TouchableOpacity>
            </View>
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
  vinculo: {
    fontSize: 12,
    fontWeight: "600",
    color: Colores.teal,
  },
  acciones: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 8,
  },
});