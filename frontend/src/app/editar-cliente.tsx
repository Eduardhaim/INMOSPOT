import { useState } from 'react';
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
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useSesion } from '../../Componentes/SesionContext';
import api from '../../service/Api';

const tipos = ['Comprador', 'Vendedor', 'Arrendatario', 'Propietario'];

export default function EditarClienteScreen() {
  const params = useLocalSearchParams<{
    id?: string;
    nombre?: string;
    apellido?: string;
    correo?: string;
    telefono?: string;
    direccion?: string;
    tipo?: string;
  }>();

  const { sesion } = useSesion();

  const [nombre, setNombre] = useState(params.nombre || '');
  const [apellido, setApellido] = useState(params.apellido || '');
  const [telefono, setTelefono] = useState(params.telefono || '');
  const [correo, setCorreo] = useState(params.correo || '');
  const [direccion, setDireccion] = useState(params.direccion || '');
  const [tipo, setTipo] = useState(params.tipo || '');
  const [cargando, setCargando] = useState(false);

  const guardarCambios = async () => {
    if (
      !nombre.trim() ||
      !apellido.trim() ||
      !telefono.trim() ||
      !correo.trim() ||
      !direccion.trim() ||
      !tipo
    ) {
      Alert.alert('Campos requeridos', 'Completa todos los campos.');
      return;
    }

    if (!correo.includes('@')) {
      Alert.alert('Correo inválido', 'Ingresa un correo electrónico válido.');
      return;
    }

    if (!params.id) {
      Alert.alert('INMOSPOT', 'No se encontró el ID del cliente.');
      return;
    }

    if (!sesion) {
      router.replace('/login');
      return;
    }

    try {
      setCargando(true);

      await api.put(
        `/cliente/${params.id}`,
        {
          nombre: nombre.trim(),
          apellido: apellido.trim(),
          telefono: telefono.trim(),
          correo: correo.trim(),
          direccion: direccion.trim(),
          tipo,
        },
        {
          headers: {
            Authorization: `Bearer ${sesion.token}`,
          },
        }
      );

      Alert.alert(
        'INMOSPOT',
        'Cliente actualizado correctamente.',
        [
          {
            text: 'Aceptar',
            onPress: () => router.replace('/clientes'),
          },
        ]
      );
    } catch (error) {
      Alert.alert(
        'INMOSPOT',
        'No se pudieron guardar los cambios del cliente.'
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <View style={styles.contenedor}>
      <StatusBar style="light" />

      <View style={styles.encabezado}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.volver}>‹ Clientes</Text>
        </TouchableOpacity>

        <Text style={styles.logo}>INMOSPOT</Text>
        <Text style={styles.titulo}>Editar cliente</Text>
        <Text style={styles.descripcion}>
          Modifica la información del cliente
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.contenido}>
        <View style={styles.tarjeta}>
          <Text style={styles.subtitulo}>Información personal</Text>

          <Text style={styles.etiqueta}>Nombre</Text>
          <TextInput
            style={styles.input}
            value={nombre}
            onChangeText={setNombre}
            placeholder="Nombre"
          />

          <Text style={styles.etiqueta}>Apellido</Text>
          <TextInput
            style={styles.input}
            value={apellido}
            onChangeText={setApellido}
            placeholder="Apellido"
          />

          <Text style={styles.etiqueta}>Teléfono</Text>
          <TextInput
            style={styles.input}
            value={telefono}
            onChangeText={setTelefono}
            placeholder="0000-0000"
            keyboardType="phone-pad"
          />

          <Text style={styles.etiqueta}>Correo electrónico</Text>
          <TextInput
            style={styles.input}
            value={correo}
            onChangeText={setCorreo}
            placeholder="ejemplo@correo.com"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.etiqueta}>Dirección</Text>
          <TextInput
            style={[styles.input, styles.direccion]}
            value={direccion}
            onChangeText={setDireccion}
            placeholder="Dirección del cliente"
            multiline
          />

          <Text style={styles.etiqueta}>Tipo de cliente</Text>

          <View style={styles.roles}>
            {tipos.map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.opcion,
                  tipo.toLowerCase() === item.toLowerCase() &&
                    styles.opcionActiva,
                ]}
                onPress={() => setTipo(item)}
              >
                <Text
                  style={[
                    styles.textoOpcion,
                    tipo.toLowerCase() === item.toLowerCase() &&
                      styles.textoActivo,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            style={styles.botonGuardar}
            onPress={guardarCambios}
            disabled={cargando}
          >
            {cargando ? (
              <ActivityIndicator color="#142D4E" />
            ) : (
              <Text style={styles.textoGuardar}>Guardar cambios</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botonCancelar}
            onPress={() => router.back()}
            disabled={cargando}
          >
            <Text style={styles.textoCancelar}>Cancelar</Text>
          </TouchableOpacity>
        </View>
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
    paddingTop: 55,
    paddingHorizontal: 22,
    paddingBottom: 28,
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
  },
  volver: {
    color: '#D9A441',
    fontSize: 15,
    marginBottom: 15,
  },
  logo: {
    color: '#D9A441',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  titulo: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 18,
  },
  descripcion: {
    color: '#D5DFEA',
    marginTop: 7,
  },
  contenido: {
    padding: 20,
    paddingBottom: 35,
  },
  tarjeta: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    elevation: 2,
  },
  subtitulo: {
    color: '#142D4E',
    fontSize: 19,
    fontWeight: 'bold',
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
    marginBottom: 18,
    color: '#26374A',
  },
  direccion: {
    height: 80,
    textAlignVertical: 'top',
    paddingTop: 12,
  },
  roles: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 25,
  },
  opcion: {
    width: '48%',
    borderWidth: 1,
    borderColor: '#D9E0E8',
    borderRadius: 9,
    padding: 12,
    alignItems: 'center',
  },
  opcionActiva: {
    backgroundColor: '#142D4E',
    borderColor: '#142D4E',
  },
  textoOpcion: {
    color: '#26374A',
    fontWeight: '600',
  },
  textoActivo: {
    color: '#FFFFFF',
  },
  botonGuardar: {
    backgroundColor: '#D9A441',
    padding: 15,
    borderRadius: 9,
    alignItems: 'center',
  },
  textoGuardar: {
    color: '#142D4E',
    fontWeight: 'bold',
    fontSize: 16,
  },
  botonCancelar: {
    padding: 14,
    alignItems: 'center',
    marginTop: 5,
  },
  textoCancelar: {
    color: '#687789',
    fontWeight: '600',
  },
});
