import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { useSesion } from '../../Componentes/SesionContext';
import api from '../../service/Api';

type Usuario = {
  id: number;
  nombre: string;
  apellido: string;
  correo: string;
  rol: string;
  clienteId?: number | null;
};

export default function Usuarios() {
  const { sesion } = useSesion();

  const [busqueda, setBusqueda] = useState('');
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [cargando, setCargando] = useState(true);

  const cargarUsuarios = async () => {
    if (!sesion) {
      router.replace('/login');
      return;
    }

    try {
      setCargando(true);

      const respuesta = await api.get<Usuario[]>('/usuario', {
        headers: {
          Authorization: `Bearer ${sesion.token}`,
        },
      });

      setUsuarios(respuesta.data);
    } catch (error) {
      Alert.alert(
        'INMOSPOT',
        'No se pudieron cargar los usuarios.'
      );
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const usuariosFiltrados = usuarios.filter((usuario) =>
    `${usuario.nombre} ${usuario.apellido}`
      .toLowerCase()
      .includes(busqueda.toLowerCase()) ||
    usuario.correo.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.replace('/inicio')}>
          <Text style={styles.volver}>← Volver al inicio</Text>
        </TouchableOpacity>

        <Text style={styles.logo}>INMOSPOT</Text>
        <Text style={styles.subtitulo}>Administración de usuarios</Text>
      </View>

      <View style={styles.contenido}>
        <Text style={styles.titulo}>Usuarios registrados</Text>

        <Text style={styles.descripcion}>
          Consulta los usuarios registrados en el sistema.
        </Text>

        <View style={styles.resumen}>
          <Text style={styles.numero}>{usuarios.length}</Text>
          <Text style={styles.resumenTexto}>Usuarios en la lista</Text>
        </View>

        <TextInput
          style={styles.busqueda}
          placeholder="Buscar por nombre o correo..."
          value={busqueda}
          onChangeText={setBusqueda}
        />

        {cargando ? (
          <ActivityIndicator size="large" color="#142D4E" />
        ) : usuariosFiltrados.length === 0 ? (
          <Text style={styles.vacio}>
            {usuarios.length === 0
              ? 'No hay usuarios registrados.'
              : 'No se encontraron usuarios.'}
          </Text>
        ) : (
          usuariosFiltrados.map((usuario) => (
            <View key={usuario.id} style={styles.tarjeta}>
              <View style={styles.avatar}>
                <Text style={styles.avatarTexto}>
                  {usuario.nombre.charAt(0)}
                </Text>
              </View>

              <View style={styles.datos}>
                <Text style={styles.nombre}>
                  {usuario.nombre} {usuario.apellido}
                </Text>

                <Text style={styles.correo}>{usuario.correo}</Text>

                <View style={styles.rol}>
                  <Text style={styles.rolTexto}>{usuario.rol}</Text>
                </View>
              </View>
            </View>
          ))
        )}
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
  },
  titulo: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#142D4E',
  },
  descripcion: {
    color: '#777777',
    marginTop: 7,
    marginBottom: 20,
  },
  resumen: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  numero: {
    color: '#D9A441',
    fontSize: 30,
    fontWeight: 'bold',
  },
  resumenTexto: {
    color: '#555555',
    marginTop: 5,
  },
  busqueda: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 8,
    padding: 13,
    marginBottom: 15,
  },
  tarjeta: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 30,
    backgroundColor: '#D9A441',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarTexto: {
    color: '#142D4E',
    fontSize: 20,
    fontWeight: 'bold',
  },
  datos: {
    flex: 1,
    marginLeft: 12,
  },
  nombre: {
    color: '#142D4E',
    fontWeight: 'bold',
    fontSize: 15,
  },
  correo: {
    color: '#777777',
    fontSize: 12,
    marginTop: 4,
  },
  rol: {
    backgroundColor: '#F5E8C9',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 5,
    alignSelf: 'flex-start',
    marginTop: 7,
  },
  rolTexto: {
    color: '#142D4E',
    fontSize: 11,
    fontWeight: 'bold',
  },
  vacio: {
    textAlign: 'center',
    color: '#777777',
    marginTop: 30,
  },
});

