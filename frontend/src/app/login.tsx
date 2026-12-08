import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Link, router } from 'expo-router';
import api from '../../service/Api';
import { useSesion } from '../../Componentes/SesionContext';
import type { DatosSesion } from '../../Modelos/Usuarios';

export default function Login() {
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [mostrarContrasena, setMostrarContrasena] = useState(false);
  const [cargando, setCargando] = useState(false);

  const { iniciarSesion } = useSesion();

  const iniciar = async () => {
    if (!correo.trim() || !contrasena) {
      Alert.alert(
        'Campos requeridos',
        'Ingresa tu correo y contraseña.'
      );
      return;
    }

    try {
      setCargando(true);

      const respuesta = await api.post<DatosSesion>('/login', {
        correo: correo.trim(),
        contrasena,
      });

      iniciarSesion(respuesta.data);

        router.replace('/inicio');
    } catch (error: any) {
      Alert.alert(
        'Error al iniciar sesión',
        error.response?.data?.mensaje ||
          'No se pudo iniciar sesión. Verifica tus datos y la conexión con el servidor.'
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.contenedor}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar style="light" />

      <ScrollView
        contentContainerStyle={styles.contenido}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.encabezado}>
          <View style={styles.logo}>
            <Text style={styles.logoTexto}>I</Text>
          </View>

          <Text style={styles.nombreApp}>INMOSPOT</Text>
          <Text style={styles.eslogan}>Tu espacio, tu futuro.</Text>
        </View>

        <View style={styles.tarjeta}>
          <Text style={styles.titulo}>¡Bienvenido!</Text>
          <Text style={styles.subtitulo}>
            Inicia sesión para continuar
          </Text>

          <Text style={styles.etiqueta}>Correo electrónico</Text>

          <TextInput
            style={styles.input}
            placeholder="ejemplo@correo.com"
            placeholderTextColor="#9CA3AF"
            value={correo}
            onChangeText={setCorreo}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.etiqueta}>Contraseña</Text>

          <View style={styles.contenedorPassword}>
            <TextInput
              style={styles.inputPassword}
              placeholder="Ingresa tu contraseña"
              placeholderTextColor="#9CA3AF"
              value={contrasena}
              onChangeText={setContrasena}
              secureTextEntry={!mostrarContrasena}
            />

            <TouchableOpacity
              onPress={() => setMostrarContrasena(!mostrarContrasena)}
            >
              <Text style={styles.mostrar}>
                {mostrarContrasena ? 'Ocultar' : 'Ver'}
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.boton}
            onPress={iniciar}
            disabled={cargando}
          >
            <Text style={styles.textoBoton}>
              {cargando ? 'Iniciando sesión...' : 'Iniciar sesión'}
            </Text>
          </TouchableOpacity>

          <View style={styles.registro}>
            <Text style={styles.textoRegistro}>
              ¿No tienes una cuenta?
            </Text>

            <Link href="/registro" style={styles.enlace}>
              Regístrate
            </Link>
          </View>
        </View>

        <Text style={styles.pie}>
          INMOSPOT © 2026
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#142D4E',
  },
  contenido: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  encabezado: {
    alignItems: 'center',
    marginBottom: 30,
  },
  logo: {
    width: 65,
    height: 65,
    borderRadius: 18,
    backgroundColor: '#D9A441',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  logoTexto: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#142D4E',
  },
  nombreApp: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 3,
  },
  eslogan: {
    color: '#D5DFEA',
    fontSize: 14,
    marginTop: 5,
  },
  tarjeta: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 25,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#142D4E',
  },
  subtitulo: {
    color: '#6B7280',
    marginTop: 7,
    marginBottom: 28,
  },
  etiqueta: {
    fontSize: 14,
    fontWeight: '600',
    color: '#26374A',
    marginBottom: 9,
  },
  input: {
    height: 52,
    borderWidth: 1,
    borderColor: '#D9E0E8',
    borderRadius: 10,
    paddingHorizontal: 14,
    marginBottom: 20,
    color: '#26374A',
  },
  contenedorPassword: {
    height: 52,
    borderWidth: 1,
    borderColor: '#D9E0E8',
    borderRadius: 10,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  inputPassword: {
    flex: 1,
    color: '#26374A',
  },
  mostrar: {
    color: '#D19A2A',
    fontWeight: 'bold',
  },
  boton: {
    height: 53,
    backgroundColor: '#D9A441',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoBoton: {
    color: '#142D4E',
    fontSize: 16,
    fontWeight: 'bold',
  },
  registro: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginTop: 24,
    gap: 5,
  },
  textoRegistro: {
    color: '#6B7280',
  },
  enlace: {
    color: '#C18B24',
    fontWeight: 'bold',
  },
  pie: {
    color: '#D5DFEA',
    textAlign: 'center',
    marginTop: 25,
    fontSize: 12,
  },
});
