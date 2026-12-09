import React, { useContext, useState } from "react";
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { AuthContext } from "../../Contextos/AuthContext";
import { NavegacionContext } from "../../Contextos/NavegacionContext";
import { Colores, EstilosGlobales } from "../../Tema";

export const FormularioLogin = () => {
  const { login, cargando } = useContext(AuthContext);
  const { irA, mostrarError } = useContext(NavegacionContext);

  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");

  const enviar = async () => {
    if (!correo.trim() || !contrasena) {
      mostrarError("Ingresa tu correo y contraseña.");
      return;
    }
    await login({ correo: correo.trim(), contrasena });
  };

  return (
    <View style={styles.contenedor}>
      <View style={styles.encabezado}>
        <Image
          source={require("../../assets/logo_inmospot.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.subtitulo}>Gestión inmobiliaria inteligente</Text>
      </View>

      <View style={EstilosGlobales.tarjeta}>
        <Text style={EstilosGlobales.tituloSeccion}>Iniciar Sesión</Text>

        <Text style={styles.etiqueta}>Correo electrónico</Text>
        <TextInput
          style={EstilosGlobales.input}
          placeholder="usuario@correo.com"
          placeholderTextColor={Colores.textoSecundario}
          autoCapitalize="none"
          keyboardType="email-address"
          value={correo}
          onChangeText={setCorreo}
        />

        <Text style={styles.etiqueta}>Contraseña</Text>
        <TextInput
          style={EstilosGlobales.input}
          placeholder="••••••••"
          placeholderTextColor={Colores.textoSecundario}
          secureTextEntry
          value={contrasena}
          onChangeText={setContrasena}
        />

        <TouchableOpacity
          style={[EstilosGlobales.botonPrimario, styles.botonEspacio]}
          onPress={enviar}
          disabled={cargando}
        >
          <Text style={EstilosGlobales.textoBotonPrimario}>
            {cargando ? "Ingresando..." : "Entrar a mi cuenta"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.enlace} onPress={() => irA("registro")}>
          <Text style={styles.textoEnlace}>
            ¿No tienes cuenta? <Text style={styles.textoEnlaceNegrita}>Regístrate aquí</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    padding: 20,
    gap: 18,
  },
  encabezado: {
    alignItems: "center",
    gap: 6,
  },
  logo: {
    width: 150,
    height: 150,
  },
  subtitulo: {
    fontSize: 13,
    color: Colores.teal,
    fontWeight: "600",
  },
  etiqueta: {
    fontSize: 13,
    fontWeight: "600",
    color: Colores.navy,
    marginTop: 4,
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