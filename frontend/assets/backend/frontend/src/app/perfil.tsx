
import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { useSesion } from '../../Componentes/SesionContext';
import api from '../../service/Api';

export default function Perfil() {
  const { sesion } = useSesion();

  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [rol, setRol] = useState('');
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargarPerfil = async () => {
      if (!sesion) {
        router.replace('/login');
        return;
      }

      try {
        const respuesta = await api.get('/perfil', {
          headers: {
            Authorization: `Bearer ${sesion.token}`,
          },
        });

        const usuario = respuesta.data.usuario || respuesta.data;

        setNombre(
          `${usuario.nombre || ''} ${usuario.apellido || ''}`.trim()
        );
        setCorreo(usuario.correo || '');
        setRol(usuario.rol || '');
      } catch (error) {
        Alert.alert(
          'INMOSPOT',
          'No se pudo cargar la información del perfil.'
        );

        setNombre(
          `${sesion.usuario.nombre} ${sesion.usuario.apellido}`.trim()
        );
        setCorreo(sesion.usuario.correo);
        setRol(sesion.usuario.rol);
      } finally {
        setCargando(false);
      }
    };

    cargarPerfil();
  }, [sesion]);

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

        <Text style={styles.nombrePerfil}>
          {cargando ? 'Cargando...' : nombre}
        </Text>
        <Text style={styles.rolPerfil}>{rol}</Text>

        <View style={styles.formulario}>
          <Text style={styles.titulo}>Información personal</Text>

          <Text style={styles.label}>Nombre completo</Text>
          <View style={styles.campo}>
            <Text style={styles.campoTexto}>
              {cargando ? 'Cargando...' : nombre}
            </Text>
          </View>

          <Text style={styles.label}>Correo electrónico</Text>
          <View style={styles.campo}>
            <Text style={styles.campoTexto}>
              {cargando ? 'Cargando...' : correo}
            </Text>
          </View>

          <Text style={styles.label}>Teléfono</Text>
          <View style={styles.campo}>
            <Text style={styles.campoTexto}>
              No disponible en el perfil
            </Text>
          </View>

          <Text style={styles.label}>Tipo de usuario</Text>
          <View style={styles.rolCaja}>
            <Text style={styles.rolTexto}>{rol}</Text>
          </View>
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
  campo: {
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#FAFAFA',
  },
  campoTexto: {
    fontSize: 15,
    color: '#555555',
  },
  rolCaja: {
    backgroundColor: '#EEEEEE',
    padding: 13,
    borderRadius: 8,
  },
  rolTexto: {
    color: '#555555',
  },
});
