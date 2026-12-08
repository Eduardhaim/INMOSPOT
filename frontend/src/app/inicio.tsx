import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { router, Redirect } from 'expo-router';
import { useState } from 'react';
import { useSesion } from '../../Componentes/SesionContext';
import api from '../../service/Api';


export default function InicioScreen() {
  const { sesion, cerrarSesion } = useSesion();
  const [cargando, setCargando] = useState(false);

  const rolUsuario = sesion?.usuario.rol || '';
  const esAgente = rolUsuario.toLowerCase() === 'agente';

  const salir = async () => {
    if (cargando) return;

    setCargando(true);

    try {
      await api.post(
        '/logout',
        {},
        {
          headers: {
            Authorization: `Bearer ${sesion?.token}`,
          },
        }
      );
 } catch (error: any) {
      Alert.alert(
        'INMOSPOT',
        error.response?.data?.mensaje ||
          'No se pudo cerrar la sesión en el servidor.'
      );
    } finally {
      cerrarSesion();
      setCargando(false);
      router.replace('/login');
    }
  };

if (!sesion) {
  return <Redirect href="/login" />;
}
  return (
    <View style={styles.contenedor}>
      <StatusBar style="light" />

      <View style={styles.encabezado}>
        <Text style={styles.logo}>INMOSPOT</Text>
        <Text style={styles.saludo}>¡Bienvenido!</Text>
        <Text style={styles.descripcion}>
          Encuentra tu próximo hogar
        </Text>
        <Text style={styles.rol}>
          Rol: {rolUsuario.toUpperCase()}
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.contenido}>
        <Text style={styles.titulo}>Menú principal</Text>

        <TouchableOpacity style={styles.tarjeta}>
          <Text style={styles.icono}>⌂</Text>
          <View>
            <Text style={styles.nombre}>Propiedades</Text>
            <Text style={styles.detalle}>
              Explora las opciones inmobiliarias
            </Text>
          </View>
        </TouchableOpacity>

        {esAgente && (
          <>
            <TouchableOpacity
              style={styles.tarjeta}
              onPress={() => router.push('/clientes')}
            >
              <Text style={styles.icono}>♙</Text>
              <View>
                <Text style={styles.nombre}>Clientes</Text>
                <Text style={styles.detalle}>
                  Administra tus clientes
                </Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.tarjeta}
              onPress={() => router.push('/usuarios')}
            >
              <Text style={styles.icono}>♧</Text>
              <View>
                <Text style={styles.nombre}>Usuarios</Text>
                <Text style={styles.detalle}>
                  Consulta los usuarios registrados
                </Text>
              </View>
            </TouchableOpacity>
          </>
        )}

        <TouchableOpacity
          style={styles.tarjeta}
          onPress={() => router.push('/perfil')}
        >
          <Text style={styles.icono}>●</Text>
          <View>
            <Text style={styles.nombre}>Mi perfil</Text>
            <Text style={styles.detalle}>
              Consulta tu información personal
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cerrar}
          onPress={salir}
          disabled={cargando}
        >
          <Text style={styles.textoCerrar}>
            {cargando ? 'Cerrando sesión...' : 'Cerrar sesión'}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.menu}>
        <Text style={styles.menuActivo}>Inicio</Text>
        <Text style={styles.menuTexto}>Propiedades</Text>
        <Text style={styles.menuTexto}>Perfil</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  encabezado: {
    backgroundColor: '#142D4E',
    paddingTop: 60,
    paddingHorizontal: 25,
    paddingBottom: 35,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  logo: {
    color: '#D9A441',
    fontSize: 25,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  saludo: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
    marginTop: 25,
  },
  descripcion: {
    color: '#D5DFEA',
    marginTop: 7,
    fontSize: 15,
  },
  rol: {
    color: '#D9A441',
    fontWeight: 'bold',
    marginTop: 12,
  },
  contenido: {
    padding: 22,
    paddingBottom: 30,
  },
  titulo: {
    color: '#142D4E',
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 18,
  },
  tarjeta: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 14,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    elevation: 2,
  },
  icono: {
    color: '#D9A441',
    fontSize: 30,
    width: 40,
    textAlign: 'center',
  },
  nombre: {
    color: '#142D4E',
    fontSize: 16,
    fontWeight: 'bold',
  },
  detalle: {
    color: '#778394',
    fontSize: 12,
    marginTop: 5,
  },
  cerrar: {
    backgroundColor: '#142D4E',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  textoCerrar: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  menu: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#FFFFFF',
    paddingVertical: 17,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  menuActivo: {
    color: '#D19A2A',
    fontWeight: 'bold',
  },
  menuTexto: {
    color: '#778394',
  },
});
