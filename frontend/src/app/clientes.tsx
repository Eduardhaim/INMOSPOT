
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useSesion } from '../../Componentes/SesionContext';
import api from '../../service/Api';

type Cliente = {
  id: number;
  nombre: string;
  apellido: string;
  correo: string;
  telefono: string;
  direccion: string;
  tipo: string;
};

const tipos = [
  'Todos',
  'Comprador',
  'Vendedor',
  'Arrendatario',
  'Propietario',
];

export default function ClientesScreen() {
  const { sesion } = useSesion();

  const [busqueda, setBusqueda] = useState('');
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [tipoSeleccionado, setTipoSeleccionado] = useState('Todos');
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    cargarClientes();
  }, []);

  const cargarClientes = async () => {
    if (!sesion) {
      router.replace('/login');
      return;
    }

    try {
      setCargando(true);

      const respuesta = await api.get('/cliente', {
        headers: {
          Authorization: `Bearer ${sesion.token}`,
        },
      });

            setClientes(respuesta.data);
    } catch (error: any) {
      Alert.alert(
        'INMOSPOT',
        error.response?.data?.mensaje ||
          'No se pudieron cargar los clientes. Intenta nuevamente.'
      );
    } finally {
      setCargando(false);
    }
  };

  const eliminarCliente = (id: number) => {
    Alert.alert(
      'Eliminar cliente',
      '¿Estás seguro de que deseas eliminar este cliente?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              await api.delete(`/cliente/${id}`, {
                headers: {
                  Authorization: `Bearer ${sesion?.token}`,
                },
              });

              setClientes((actuales) =>
                actuales.filter((cliente) => cliente.id !== id)
              );

              Alert.alert('INMOSPOT', 'Cliente eliminado correctamente.');
             } catch (error: any) {
              Alert.alert(
                'INMOSPOT',
                error.response?.data?.mensaje ||
                  'No se pudo eliminar el cliente.'
              );
            }
          },
        },
      ]
    );
  };

  const clientesFiltrados = clientes.filter((cliente) => {
    const nombreCompleto =
      `${cliente.nombre} ${cliente.apellido}`.toLowerCase();

    const coincideNombre = nombreCompleto.includes(
      busqueda.toLowerCase()
    );

    const coincideTipo =
      tipoSeleccionado === 'Todos' ||
      cliente.tipo.toLowerCase() === tipoSeleccionado.toLowerCase();

    return coincideNombre && coincideTipo;
  });

  return (
    <View style={styles.contenedor}>
      <StatusBar style="light" />

      <View style={styles.encabezado}>
        <TouchableOpacity onPress={() => router.push('/inicio')}>
          <Text style={styles.volver}>‹ Inicio</Text>
        </TouchableOpacity>

        <Text style={styles.logo}>INMOSPOT</Text>
        <Text style={styles.titulo}>Gestión de clientes</Text>
        <Text style={styles.descripcion}>
          Administra la información de tus clientes
        </Text>
      </View>

      <ScrollView
        style={styles.contenido}
        contentContainerStyle={styles.contenidoInterno}
        showsVerticalScrollIndicator={true}
      >
        <TextInput
          style={styles.buscar}
          placeholder="Buscar cliente..."
          placeholderTextColor="#8994A3"
          value={busqueda}
          onChangeText={setBusqueda}
        />

        <View style={styles.filtros}>
          {tipos.map((tipo) => (
            <TouchableOpacity
              key={tipo}
              style={[
                styles.filtro,
                tipoSeleccionado === tipo && styles.filtroActivo,
              ]}
              onPress={() => setTipoSeleccionado(tipo)}
            >
              <Text
                style={[
                  styles.textoFiltro,
                  tipoSeleccionado === tipo && styles.textoFiltroActivo,
                ]}
              >
                {tipo}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.botonAgregar}
          onPress={() => router.push('/nuevo-cliente')}
        >
          <Text style={styles.textoAgregar}>+ Agregar cliente</Text>
        </TouchableOpacity>

        <Text style={styles.subtitulo}>
          Lista de clientes ({clientesFiltrados.length})
        </Text>

        {cargando ? (
          <ActivityIndicator size="large" color="#142D4E" />
        ) : (
          <>
            {clientesFiltrados.map((cliente) => (
              <View style={styles.tarjeta} key={cliente.id}>
                <View style={styles.fila}>
                  <View style={styles.avatar}>
                    <Text style={styles.avatarTexto}>
                      {cliente.nombre.charAt(0).toUpperCase()}
                    </Text>
                  </View>

                  <View style={styles.informacion}>
                    <Text style={styles.nombre}>
                      {cliente.nombre} {cliente.apellido}
                    </Text>
                    <Text style={styles.tipo}>{cliente.tipo}</Text>
                  </View>
                </View>

                <Text style={styles.dato}>✉ {cliente.correo}</Text>
                <Text style={styles.dato}>☎ {cliente.telefono}</Text>

                <View style={styles.botones}>
                  <TouchableOpacity
                    style={styles.editar}
                    onPress={() =>
                      router.push({
                        pathname: '/editar-cliente',
                        params: {
                          id: String(cliente.id),
                          nombre: cliente.nombre,
                          apellido: cliente.apellido,
                          correo: cliente.correo,
                          telefono: cliente.telefono,
                          direccion: cliente.direccion,
                          tipo: cliente.tipo,
                        },
                      })
                    }
                  >
                    <Text style={styles.textoEditar}>Editar</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.eliminar}
                    onPress={() => eliminarCliente(cliente.id)}
                  >
                    <Text style={styles.textoEliminar}>Eliminar</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}

            {clientesFiltrados.length === 0 && (
              <Text style={styles.vacio}>
                No se encontraron clientes.
              </Text>
            )}
          </>
        )}
      </ScrollView>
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
    paddingTop: 25,
    paddingHorizontal: 22,
    paddingBottom: 18,
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
  },
  volver: {
    color: '#D9A441',
    fontSize: 14,
    marginBottom: 8,
  },
  logo: {
    color: '#D9A441',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  titulo: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 10,
  },
  descripcion: {
    color: '#D5DFEA',
    marginTop: 4,
    fontSize: 14,
  },
  contenido: {
    flex: 1,
    width: '100%',
  },
  contenidoInterno: {
    width: '100%',
    maxWidth: 850,
    alignSelf: 'center',
    padding: 20,
    paddingBottom: 40,
  },
  buscar: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E0E5EC',
    marginBottom: 18,
    color: '#26374A',
    width: '100%',
  },
  filtros: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 18,
    gap: 8,
  },
  filtro: {
    width: '47%',
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E5EC',
  },
  filtroActivo: {
    backgroundColor: '#142D4E',
    borderColor: '#142D4E',
  },
  textoFiltro: {
    color: '#142D4E',
    fontSize: 13,
  },
  textoFiltroActivo: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  botonAgregar: {
    backgroundColor: '#D9A441',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 22,
  },
  textoAgregar: {
    color: '#142D4E',
    fontWeight: 'bold',
    fontSize: 15,
  },
  subtitulo: {
    fontSize: 18,
    color: '#142D4E',
    fontWeight: 'bold',
    marginBottom: 15,
  },
  tarjeta: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 17,
    marginBottom: 14,
    elevation: 2,
  },
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: '#E9EFF6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarTexto: {
    color: '#142D4E',
    fontSize: 20,
    fontWeight: 'bold',
  },
  informacion: {
    marginLeft: 12,
  },
  nombre: {
    color: '#142D4E',
    fontSize: 16,
    fontWeight: 'bold',
  },
  tipo: {
    color: '#C18B24',
    marginTop: 4,
    fontSize: 13,
  },
  dato: {
    color: '#687789',
    fontSize: 13,
    marginBottom: 8,
  },
  botones: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
  editar: {
    flex: 1,
    backgroundColor: '#E9EFF6',
    padding: 11,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoEditar: {
    color: '#142D4E',
    fontWeight: 'bold',
  },
  eliminar: {
    flex: 1,
    backgroundColor: '#FCE8E8',
    padding: 11,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoEliminar: {
    color: '#C0392B',
    fontWeight: 'bold',
  },
  vacio: {
    textAlign: 'center',
    color: '#687789',
    marginTop: 30,
  },
});

