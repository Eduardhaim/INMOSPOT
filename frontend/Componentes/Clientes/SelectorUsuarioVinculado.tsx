import React, { useContext, useEffect } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { ClientesContext } from "../../Contextos/ClientesContext";
import { Colores, EstilosGlobales } from "../../Tema";

export const SelectorUsuarioVinculado = () => {
  const {
    usuariosNoAgentes,
    clienteSeleccionado,
    usuarioIdForm,
    setUsuarioIdForm,
    cargarUsuarios,
  } = useContext(ClientesContext);

  useEffect(() => {
    cargarUsuarios();
  }, [cargarUsuarios]);

  const bloqueadoPorVinculoPrevio = Boolean(clienteSeleccionado?.usuarioId);

  return (
    <View style={styles.contenedor}>
      <Text style={EstilosGlobales.subtitulo}>
        Vincular cuenta de usuario (opcional)
      </Text>

      {bloqueadoPorVinculoPrevio ? (
        <View style={styles.avisoBloqueo}>
          <Text style={styles.textoBloqueo}>
            Vinculado al usuario #{clienteSeleccionado?.usuarioId} (no modificable).
          </Text>
        </View>
      ) : (
        <View style={styles.lista}>
          <TouchableOpacity
            style={[
              styles.item,
              usuarioIdForm === null && styles.itemActivo,
            ]}
            onPress={() => setUsuarioIdForm(null)}
          >
            <Text
              style={[
                styles.textoItem,
                usuarioIdForm === null && styles.textoItemActivo,
              ]}
            >
              Sin vincular (null)
            </Text>
          </TouchableOpacity>

          {usuariosNoAgentes.map((u) => {
            const yaVinculado = Boolean(u.clienteId);
            const seleccionado = usuarioIdForm === u.id;
            return (
              <TouchableOpacity
                key={u.id}
                disabled={yaVinculado}
                style={[
                  styles.item,
                  seleccionado && styles.itemActivo,
                  yaVinculado && styles.itemDeshabilitado,
                ]}
                onPress={() => setUsuarioIdForm(u.id)}
              >
                <Text
                  style={[
                    styles.textoItem,
                    seleccionado && styles.textoItemActivo,
                    yaVinculado && styles.textoDeshabilitado,
                  ]}
                >
                  #{u.id} · {u.nombre} {u.apellido} ({u.rol})
                </Text>
                <Text
                  style={[
                    styles.estado,
                    seleccionado && styles.textoItemActivo,
                  ]}
                >
                  {yaVinculado
                    ? `Vinculado a cliente #${u.clienteId}`
                    : "Disponible"}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    gap: 8,
    marginVertical: 6,
  },
  avisoBloqueo: {
    backgroundColor: Colores.infoFondo,
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colores.skyBlue,
  },
  textoBloqueo: {
    color: Colores.navy,
    fontSize: 13,
  },
  lista: {
    gap: 6,
  },
  item: {
    padding: 10,
    borderRadius: 10,
    backgroundColor: Colores.beige,
    borderWidth: 1,
    borderColor: Colores.skyBlue,
    gap: 2,
  },
  itemActivo: {
    backgroundColor: Colores.teal,
    borderColor: Colores.teal,
  },
  itemDeshabilitado: {
    opacity: 0.55,
  },
  textoItem: {
    color: Colores.navy,
    fontSize: 13,
    fontWeight: "600",
  },
  textoItemActivo: {
    color: Colores.white,
  },
  textoDeshabilitado: {
    color: Colores.textoSecundario,
  },
  estado: {
    fontSize: 11,
    color: Colores.textoSecundario,
  },
});