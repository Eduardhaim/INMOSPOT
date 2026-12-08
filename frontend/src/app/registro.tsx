import { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Link, router } from 'expo-router';
import api from '../../service/Api';

const roles = [
  'Comprador',
  'Vendedor',
  'Arrendatario',
  'Propietario',
];

export default function RegistroScreen() {
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [rol, setRol] = useState('');
  const [cargando, setCargando] = useState(false);

  const registrar = async () => {
    if (!nombre.trim() || !apellido.trim() || !correo.trim() || !contrasena || !rol) {
      Alert.alert('Campos requeridos', 'Completa todos los campos.');
      return;
    }

    if (contrasena.length < 8) {
      Alert.alert(
        'Contraseña inválida',
        'La contraseña debe tener al menos 8 caracteres.'
      );
      return;
    }

    try {
      setCargando(true);

      await api.post('/registro', {
        nombre: nombre.trim(),
        apellido: apellido.trim(),
        correo: correo.trim(),
        contrasena,
        rol: rol.toLowerCase(),
      });

      Alert.alert(
        'INMOSPOT',
        'Tu cuenta se ha registrado correctamente.',
        [
          {
            text: 'Aceptar',
            onPress: () => router.replace('/login'),
          },
        ]
      );
    } catch (error) {
      Alert.alert(
        'Error de registro',
        'No se pudo registrar la cuenta. Verifica los datos y la conexión con el servidor.'
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.contenedor}>
      <View style={styles.encabezado}>
        <Text style={styles.logo}>INMOSPOT</Text>
        <Text style={styles.subtitulo}>Crea tu cuenta</Text>
      </View>

      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>Registro de usuario</Text>

        <Text style={styles.etiqueta}>Nombre</Text>
        <TextInput
          style={styles.input}
          placeholder="Ingresa tu nombre"
          value={nombre}
          onChangeText={setNombre}
        />

        <Text style={styles.etiqueta}>Apellido</Text>
        <TextInput
          style={styles.input}
          placeholder="Ingresa tu apellido"
          value={apellido}
          onChangeText={setApellido}
        />

        <Text style={styles.etiqueta}>Correo electrónico</Text>
        <TextInput
          style={styles.input}
          placeholder="ejemplo@correo.com"
          keyboardType="email-address"
          autoCapitalize="none"
          value={correo}
          onChangeText={setCorreo}
        />

        <Text style={styles.etiqueta}>Contraseña</Text>
        <TextInput
          style={styles.input}
          placeholder="Mínimo 8 caracteres"
          secureTextEntry
          value={contrasena}
          onChangeText={setContrasena}
        />

        <Text style={styles.etiqueta}>Selecciona tu rol</Text>

        <View style={styles.roles}>
          {roles.map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.opcionRol,
                rol === item && styles.rolSeleccionado,
              ]}
              onPress={() => setRol(item)}
            >
              <Text
                style={[
                  styles.textoRol,
                  rol === item && styles.textoRolSeleccionado,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.boton}
          onPress={registrar}
          disabled={cargando}
        >
          <Text style={styles.textoBoton}>
            {cargando ? 'Registrando...' : 'Crear cuenta'}
          </Text>
        </TouchableOpacity>

        <View style={styles.pie}>
          <Text style={styles.textoPie}>¿Ya tienes una cuenta?</Text>
          <Link href="/login" style={styles.enlace}>
            Iniciar sesión
          </Link>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flexGrow: 1,
    backgroundColor: '#142D4E',
    justifyContent: 'center',
    padding: 22,
  },
  encabezado: {
    alignItems: 'center',
    marginBottom: 25,
  },
  logo: {
    color: '#D9A441',
    fontSize: 30,
    fontWeight: 'bold',
    letterSpacing: 3,
  },
  subtitulo: {
    color: '#FFFFFF',
    marginTop: 8,
  },
  tarjeta: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 22,
  },
  titulo: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#142D4E',
    marginBottom: 22,
  },
  etiqueta: {
    color: '#26374A',
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#D9E0E8',
    borderRadius: 9,
    paddingHorizontal: 12,
    marginBottom: 17,
    color: '#26374A',
  },
  roles: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 24,
  },
  opcionRol: {
    width: '48%',
    padding: 13,
    borderWidth: 1,
    borderColor: '#D9E0E8',
    borderRadius: 9,
    alignItems: 'center',
  },
  rolSeleccionado: {
    backgroundColor: '#142D4E',
    borderColor: '#142D4E',
  },
  textoRol: {
    color: '#26374A',
    fontWeight: '600',
  },
  textoRolSeleccionado: {
    color: '#FFFFFF',
  },
  boton: {
    backgroundColor: '#D9A441',
    padding: 16,
    borderRadius: 9,
    alignItems: 'center',
  },
  textoBoton: {
    color: '#142D4E',
    fontWeight: 'bold',
    fontSize: 16,
  },
  pie: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 5,
    marginTop: 22,
  },
  textoPie: {
    color: '#6B7280',
  },
  enlace: {
    color: '#C18B24',
    fontWeight: 'bold',
  },
});
