
import React, { useContext, useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { ClientesContext } from "../../Contextos/ClientesContext";
import { NavegacionContext } from "../../Contextos/NavegacionContext";
import { TipoCliente } from "../../Modelos/Cliente";
import { Colores, EstilosGlobales } from "../../Tema";
import { SelectorUsuarioVinculado } from "./SelectorUsuarioVinculado";

const tiposCliente: TipoCliente[] = [
  "comprador",
  "vendedor",
  "arrendatario",
  "propietario",
];

export const FormularioCliente = () => {
  const {
    clienteSeleccionado,
    usuarioIdForm,
    setUsuarioIdForm,
    seleccionarCliente,
    crearCliente,
    actualizarCliente,
    cargando,
  } = useContext(ClientesContext);

  const { mostrarError } = useContext(NavegacionContext);

  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [telefono, setTelefono] = useState("");
  const [correo, setCorreo] = useState("");
  const [direccion, setDireccion] = useState("");
  const [tipo, setTipo] = useState<TipoCliente>("comprador");

  useEffect(() => {
    if (clienteSeleccionado) {
      setNombre(clienteSeleccionado.nombre);
      setApellido(clienteSeleccionado.apellido);
      setTelefono(clienteSeleccionado.telefono);
      setCorreo(clienteSeleccionado.correo);
      setDireccion(clienteSeleccionado.direccion ?? "");
      setTipo(clienteSeleccionado.tipo);
      setUsuarioIdForm(clienteSeleccionado.usuarioId ?? null);
    } else {
      setNombre("");
      setApellido("");
      setTelefono("");
      setCorreo("");
      setDireccion("");
      setTipo("comprador");
      setUsuarioIdForm(null);
    }
  }, [clienteSeleccionado, setUsuarioIdForm]);

  const limpiar = () => {
    seleccionarCliente(null);
    setUsuarioIdForm(null);
    setNombre("");
    setApellido("");
    setTelefono("");
    setCorreo("");
    setDireccion("");
    setTipo("comprador");
  };

  const guardar = async () => {
    if (
      !nombre.trim() ||
      !apellido.trim() ||
      !telefono.trim() ||
      !correo.trim()
    ) {
      mostrarError("Completa todos los campos obligatorios del cliente.");
      return;
    }

    const payload = {
      nombre: nombre.trim(),
      apellido: apellido.trim(),
      telefono: telefono.trim(),
      correo: correo.trim(),
      direccion: direccion.trim() || null,
      tipo,
      usuarioId: usuarioIdForm,
    };

    const ok = clienteSeleccionado
      ? await actualizarCliente(clienteSeleccionado.id, payload)
      : await crearCliente(payload);

    if (ok) {
      limpiar();
    }
  };

  return (
    <View style={[EstilosGlobales.tarjeta, styles.contenedor]}>
      <Text style={EstilosGlobales.tituloSeccion}>
        {clienteSeleccionado
          ? `Editar cliente #${clienteSeleccionado.id}`
          : "Registrar nuevo cliente"}
      </Text>

      <TextInput
        style={EstilosGlobales.input}
        placeholder="Nombre"
        placeholderTextColor={Colores.textoSecundario}
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        style={EstilosGlobales.input}
        placeholder="Apellido"
        placeholderTextColor={Colores.textoSecundario}
        value={apellido}
        onChangeText={setApellido}
      />

      <TextInput
        style={EstilosGlobales.input}
        placeholder="Teléfono"
        placeholderTextColor={Colores.textoSecundario}
        keyboardType="phone-pad"
        value={telefono}
        onChangeText={setTelefono}
      />

      <TextInput
        style={EstilosGlobales.input}
        placeholder="Correo electrónico"
        placeholderTextColor={Colores.textoSecundario}
        autoCapitalize="none"
        keyboardType="email-address"
        value={correo}
        onChangeText={setCorreo}
      />

      <TextInput
        style={EstilosGlobales.input}
        placeholder="Dirección (opcional)"
        placeholderTextColor={Colores.textoSecundario}
        value={direccion}
        onChangeText={setDireccion}
      />

      <Text style={EstilosGlobales.subtitulo}>
        Tipo de cliente {clienteSeleccionado ? "(bloqueado al editar)" : ""}
      </Text>

      <View style={styles.tipos}>
        {tiposCliente.map((t) => (
          <TouchableOpacity
            key={t}
            disabled={Boolean(clienteSeleccionado)}
            style={[
              EstilosGlobales.chip,
              tipo === t && EstilosGlobales.chipActivo,
              Boolean(clienteSeleccionado) && styles.deshabilitado,
            ]}
            onPress={() => setTipo(t)}
          >
            <Text
              style={[
                EstilosGlobales.textoChip,
                tipo === t && EstilosGlobales.textoChipActivo,
              ]}
            >
              {t}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <SelectorUsuarioVinculado />

      <View style={styles.acciones}>
        <TouchableOpacity
          style={[EstilosGlobales.botonPrimario, styles.botonFlex]}
          onPress={guardar}
          disabled={cargando}
        >
          <Text style={EstilosGlobales.textoBotonPrimario}>
            {clienteSeleccionado ? "Guardar cambios" : "Crear cliente"}
          </Text>
        </TouchableOpacity>

        {clienteSeleccionado && (
          <TouchableOpacity
            style={EstilosGlobales.botonSuave}
            onPress={limpiar}
          >
            <Text style={EstilosGlobales.textoBotonSuave}>
              Cancelar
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
    gap: 10,
  },
  tipos: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  deshabilitado: {
    opacity: 0.6,
  },
  acciones: {
    flexDirection: "row",
    gap: 8,
    marginTop: 6,
  },
  botonFlex: {
    flex: 1,
  },
});
