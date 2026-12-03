import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { router } from 'expo-router';

export default function Perfil() {
  const [nombre, setNombre] = useState('María López');
  const [correo, setCorreo] = useState('maria@gmail.com');
  const [telefono, setTelefono] = useState('9999-1234');
  const [rol, setRol] = useState('Comprador');

  const guardarCambios = () => {
    Alert.alert(
      'INMOSPOT',
      'Los cambios del perfil están listos. Más adelante se conectarán al backend.'
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.volver}>← Volver</Text>
        </TouchableOpacity>

        <Text style={styles.logo}>INMOSPOT</Text>
        <Text style={styles.subtitulo}>Mi perfil</Text>
      </View>

      <View style={styles.contenido}>
        <View style={styles.avatar}>
          <Text style={styles.avatarTexto}>
            {nombre.charAt(0).toUpperCase()}
          </Text>
        </View>

        <Text style={styles.nombrePerfil}>{nombre}</Text>
        <Text style={styles.rolPerfil}>{rol}</Text>

        <View style={styles.formulario}>
          <Text style={styles.titulo}>Información personal</Text>

          <Text style={styles.label}>Nombre completo</Text>
          <TextInput
            style={styles.input}
            value={nombre}
            onChangeText={setNombre}
            placeholder="Ingrese su nombre"
          />

          <Text style={styles.label}>Correo electrónico</Text>
          <TextInput
            style={styles.input}
            value={correo}
            onChangeText={setCorreo}
            placeholder="Ingrese su correo"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.label}>Teléfono</Text>
          <TextInput
            style={styles.input}
            value={telefono}
            onChangeText={setTelefono}
            placeholder="Ingrese su teléfono"
            keyboardType="phone-pad"
          />

          <Text style={styles.label}>Tipo de usuario</Text>
          <View style={styles.rolCaja}>
            <Text style={styles.rolTexto}>{rol}</Text>
          </View>

          <TouchableOpacity
            style={styles.boton}
            onPress={guardarCambios}
          >
            <Text style={styles.botonTexto}>Guardar cambios</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  header: {
    backgroundColor: '#142D4E',
    padding: 25,
    paddingTop: 45,
  },
  volver: {
    color: '#FFFFFF',
    fontSize: 16,
    marginBottom: 20,
  },
  logo: {
    color: '#D9A441',
    fontSize: 27,
    fontWeight: 'bold',
  },
  subtitulo: {
    color: '#FFFFFF',
    fontSize: 20,
    marginTop: 8,
  },
  contenido: {
    padding: 20,
    alignItems: 'center',
  },
  avatar: {
    width: 85,
    height: 85,
    borderRadius: 50,
    backgroundColor: '#D9A441',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  avatarTexto: {
    color: '#142D4E',
    fontSize: 35,
    fontWeight: 'bold',
  },
  nombrePerfil: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#142D4E',
    marginTop: 12,
  },
  rolPerfil: {
    color: '#777777',
    marginTop: 5,
  },
  formulario: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginTop: 25,
  },
  titulo: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#142D4E',
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#333333',
    marginBottom: 7,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    backgroundColor: '#FAFAFA',
  },
  rolCaja: {
    backgroundColor: '#EEEEEE',
    padding: 13,
    borderRadius: 8,
  },
  rolTexto: {
    color: '#555555',
  },
  boton: {
    backgroundColor: '#142D4E',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 25,
  },
  botonTexto: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});