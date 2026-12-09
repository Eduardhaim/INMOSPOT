import React, { useContext, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { AuthContext } from "../../Contextos/AuthContext";
import { NavegacionContext } from "../../Contextos/NavegacionContext";
import { RolPublico } from "../../Modelos/Usuario";
import { Colores, EstilosGlobales } from "../../Tema";

const rolesPublicos: RolPublico[] = [
  "comprador",
  "vendedor",
  "arrendatario",
  "propietario",
];

export const FormularioRegistro = () => {
  const { registro, cargando } = useContext(AuthContext);
  const { irA, mostrarError } = useContext(NavegacionContext);

  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [rol, setRol] = useState<RolPublico>("comprador");

  const enviar = async () => {
    if (!nombre.trim() || !apellido.trim() || !correo.trim()) {
      mostrarError("Completa nombre, apellido y correo.");
      return;
    }
    if (contrasena.length < 8 || contrasena.length > 72) {
      mostrarError("La contraseña debe tener entre 8 y 72 caracteres.");
      return;
    }

    await registro({
      nombre: nombre.trim(),
      apellido: apellido.trim(),
      correo: correo.trim(),
      contrasena,
      rol,
    });
  };

  return (
    <View style={styles.contenedor}>
      <View style={EstilosGlobales.tarjeta}>
        <Text style={EstilosGlobales.tituloSeccion}>Crear cuenta nueva</Text>
        <Text style={EstilosGlobales.textoSecundario}>
          Regístrate para explorar o gestionar propiedades en INMOSPOT.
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
          placeholder="Correo electrónico"
          placeholderTextColor={Colores.textoSecundario}
          autoCapitalize="none"
          keyboardType="email-address"
          value={correo}
          onChangeText={setCorreo}
        />
        <TextInput
          style={EstilosGlobales.input}
          placeholder="Contraseña (mínimo 8 caracteres)"
          placeholderTextColor={Colores.textoSecundario}
          secureTextEntry
          value={contrasena}
          onChangeText={setContrasena}
        />

        <Text style={styles.etiqueta}>Selecciona tu rol:</Text>
        <View style={styles.roles}>
          {rolesPublicos.map((r) => (
            <TouchableOpacity
              key={r}
              style={[EstilosGlobales.chip, rol === r && EstilosGlobales.chipActivo]}
              onPress={() => setRol(r)}
            >
              <Text
                style={[
                  EstilosGlobales.textoChip,
                  rol === r && EstilosGlobales.textoChipActivo,
                ]}
              >
                {r}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={[EstilosGlobales.botonPrimario, styles.botonEspacio]}
          onPress={enviar}
          disabled={cargando}
        >
          <Text style={EstilosGlobales.textoBotonPrimario}>
            {cargando ? "Registrando..." : "Crear cuenta"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.enlace} onPress={() => irA("login")}>
          <Text style={styles.textoEnlace}>
            ¿Ya tienes cuenta? <Text style={styles.textoEnlaceNegrita}>Inicia sesión</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    padding: 16,
  },
  etiqueta: {
    fontSize: 13,
    fontWeight: "600",
    color: Colores.navy,
    marginTop: 6,
  },
  roles: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  botonEspacio: {
    marginTop: 10,
  },
  enlace: {
    paddingVertical: 10,
    alignItems: "center",
  },
  textoEnlace: {
    color: Colores.textoSecundario,
    fontSize: 13,
  },
  textoEnlaceNegrita: {
    color: Colores.teal,
    fontWeight: "700",
  },
});