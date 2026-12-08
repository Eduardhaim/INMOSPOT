import React, { useContext, useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { AuthContext } from "../../Contextos/AuthContext";
import { ClientesContext } from "../../Contextos/ClientesContext";
import { NavegacionContext } from "../../Contextos/NavegacionContext";
import { PropiedadesContext } from "../../Contextos/PropiedadesContext";
import {
  FinalidadPropiedad,
  PropiedadPayload,
  TipoPropiedad,
} from "../../Modelos/Propiedad";
import { Colores, EstilosGlobales } from "../../Tema";

const tipos: TipoPropiedad[] = ["casa", "apartamento", "terreno", "local"];
const finalidades: FinalidadPropiedad[] = ["venta", "alquiler"];

export const FormularioPropiedad = () => {
  const { usuario } = useContext(AuthContext);
  const { clientes, cargarClientes } = useContext(ClientesContext);
  const {
    propiedadSeleccionada,
    modoEdicion,
    crearPropiedad,
    actualizarPropiedad,
    agregarFotoUrl,
    cargando,
  } = useContext(PropiedadesContext);
  const { volver, mostrarError } = useContext(NavegacionContext);

  const esAgente = usuario?.rol === "agente";

  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [tipo, setTipo] = useState<TipoPropiedad>("casa");
  const [finalidad, setFinalidad] = useState<FinalidadPropiedad>("venta");
  const [precio, setPrecio] = useState("");
  const [ubicacion, setUbicacion] = useState("");
  const [zona, setZona] = useState("");
  const [caracteristicas, setCaracteristicas] = useState("");
  const [urlFoto, setUrlFoto] = useState("");
  const [clienteId, setClienteId] = useState<number | null>(null);

  useEffect(() => {
    if (esAgente) {
      cargarClientes();
    }
  }, [esAgente, cargarClientes]);

  useEffect(() => {
    if (modoEdicion && propiedadSeleccionada) {
      setTitulo(propiedadSeleccionada.titulo);
      setDescripcion(propiedadSeleccionada.descripcion);
      setTipo(propiedadSeleccionada.tipo);
      setFinalidad(propiedadSeleccionada.finalidad);
      setPrecio(String(propiedadSeleccionada.precio));
      setUbicacion(propiedadSeleccionada.ubicacion);
      setZona(propiedadSeleccionada.zona);
      setCaracteristicas(propiedadSeleccionada.caracteristicas);
      setUrlFoto("");
      setClienteId(propiedadSeleccionada.clienteId);
    } else {
      setTitulo("");
      setDescripcion("");
      setTipo("casa");
      setFinalidad("venta");
      setPrecio("");
      setUbicacion("");
      setZona("");
      setCaracteristicas("");
      setUrlFoto("");
      setClienteId(null);
    }
  }, [modoEdicion, propiedadSeleccionada]);

  const titularesDisponibles = clientes.filter(
    (c) => c.tipo === "propietario" || c.tipo === "vendedor"
  );

  const guardar = async () => {
    const precioNum = Number(precio);
    if (
      !titulo.trim() ||
      !descripcion.trim() ||
      !ubicacion.trim() ||
      !zona.trim() ||
      !caracteristicas.trim()
    ) {
      mostrarError("Completa todos los campos de texto de la propiedad.");
      return;
    }
    if (Number.isNaN(precioNum) || precioNum <= 0) {
      mostrarError("Ingresa un precio numérico positivo.");
      return;
    }
    if (esAgente && !clienteId) {
      mostrarError("Selecciona el cliente titular (propietario o vendedor).");
      return;
    }

    const payload: PropiedadPayload = {
      titulo: titulo.trim(),
      descripcion: descripcion.trim(),
      tipo,
      finalidad,
      precio: precioNum,
      ubicacion: ubicacion.trim(),
      zona: zona.trim(),
      caracteristicas: caracteristicas.trim(),
    };

    if (esAgente && clienteId) {
      payload.clienteId = clienteId;
    }

    const resultado =
      modoEdicion && propiedadSeleccionada
        ? await actualizarPropiedad(propiedadSeleccionada.id, payload)
        : await crearPropiedad(payload);

    // Soporta tanto si crearPropiedad/actualizarPropiedad devuelve boolean como si devuelve { id } o el id numérico
    const ok = Boolean(resultado);
    if (!ok) return;

    const urlLimpia = urlFoto.trim();
    const propiedadIdDestino =
      typeof resultado === "object" && resultado !== null && "id" in resultado
        ? Number((resultado as { id?: number }).id)
        : typeof resultado === "number"
        ? resultado
        : modoEdicion && propiedadSeleccionada
        ? propiedadSeleccionada.id
        : null;

    if (urlLimpia && propiedadIdDestino && agregarFotoUrl) {
      await agregarFotoUrl(propiedadIdDestino, urlLimpia);
    }

    volver();
  };

  return (
    <View style={[EstilosGlobales.tarjeta, styles.contenedor]}>
      <Text style={EstilosGlobales.tituloSeccion}>
        {modoEdicion && propiedadSeleccionada
          ? `Editar propiedad #${propiedadSeleccionada.id}`
          : "Registrar nueva propiedad"}
      </Text>

      <TextInput
        style={EstilosGlobales.input}
        placeholder="Título"
        placeholderTextColor={Colores.textoSecundario}
        value={titulo}
        onChangeText={setTitulo}
      />
      <TextInput
        style={[EstilosGlobales.input, styles.multiline]}
        placeholder="Descripción"
        placeholderTextColor={Colores.textoSecundario}
        multiline
        value={descripcion}
        onChangeText={setDescripcion}
      />

      <Text style={EstilosGlobales.subtitulo}>Tipo</Text>
      <View style={styles.filaWrap}>
        {tipos.map((t) => (
          <TouchableOpacity
            key={t}
            style={[
              EstilosGlobales.chip,
              tipo === t && EstilosGlobales.chipActivo,
            ]}
            onPress={() => setTipo(t)}
          >
            <Text
              style={[
                EstilosGlobales.textoChip,
                tipo === t && EstilosGlobales.textoChipActivo,
              ]}
            >
              {t}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={EstilosGlobales.subtitulo}>Finalidad</Text>
      <View style={styles.filaWrap}>
        {finalidades.map((f) => (
          <TouchableOpacity
            key={f}
            style={[
              EstilosGlobales.chip,
              finalidad === f && EstilosGlobales.chipActivo,
            ]}
            onPress={() => setFinalidad(f)}
          >
            <Text
              style={[
                EstilosGlobales.textoChip,
                finalidad === f && EstilosGlobales.textoChipActivo,
              ]}
            >
              {f}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TextInput
        style={EstilosGlobales.input}
        placeholder="Precio"
        placeholderTextColor={Colores.textoSecundario}
        keyboardType="decimal-pad"
        value={precio}
        onChangeText={setPrecio}
      />
      <TextInput
        style={EstilosGlobales.input}
        placeholder="Ubicación (ej. Tegucigalpa)"
        placeholderTextColor={Colores.textoSecundario}
        value={ubicacion}
        onChangeText={setUbicacion}
      />
      <TextInput
        style={EstilosGlobales.input}
        placeholder="Zona (ej. Colonia Palmira)"
        placeholderTextColor={Colores.textoSecundario}
        value={zona}
        onChangeText={setZona}
      />
      <TextInput
        style={EstilosGlobales.input}
        placeholder="Características"
        placeholderTextColor={Colores.textoSecundario}
        value={caracteristicas}
        onChangeText={setCaracteristicas}
      />

      <Text style={EstilosGlobales.subtitulo}>URL de fotografía (opcional)</Text>
      <TextInput
        style={EstilosGlobales.input}
        placeholder="https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1000&q=80"
        placeholderTextColor={Colores.textoSecundario}
        autoCapitalize="none"
        value={urlFoto}
        onChangeText={setUrlFoto}
      />

      {esAgente && (
        <View style={styles.seccion}>
          <Text style={EstilosGlobales.subtitulo}>
            Cliente titular (propietario/vendedor)
          </Text>
          {titularesDisponibles.length === 0 ? (
            <Text style={EstilosGlobales.textoSecundario}>
              No hay fichas de propietarios o vendedores registradas.
            </Text>
          ) : (
            titularesDisponibles.map((c) => (
              <TouchableOpacity
                key={c.id}
                style={[
                  styles.itemTitular,
                  clienteId === c.id && styles.itemTitularActivo,
                ]}
                onPress={() => setClienteId(c.id)}
              >
                <Text
                  style={[
                    styles.textoTitular,
                    clienteId === c.id && styles.textoTitularActivo,
                  ]}
                >
                  #{c.id} · {c.nombre} {c.apellido} ({c.tipo})
                </Text>
              </TouchableOpacity>
            ))
          )}
        </View>
      )}

      <View style={styles.acciones}>
        <TouchableOpacity
          style={[EstilosGlobales.botonPrimario, styles.botonFlex]}
          onPress={guardar}
          disabled={cargando}
        >
          <Text style={EstilosGlobales.textoBotonPrimario}>
            {modoEdicion ? "Guardar cambios" : "Crear propiedad"}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[EstilosGlobales.botonSuave, styles.botonFlex]}
          onPress={volver}
        >
          <Text style={EstilosGlobales.textoBotonSuave}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    margin: 12,
    gap: 10,
  },
  multiline: {
    minHeight: 70,
    textAlignVertical: "top",
  },
  seccion: {
    gap: 6,
    marginTop: 4,
  },
  filaWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  itemTitular: {
    padding: 10,
    borderRadius: 10,
    backgroundColor: Colores.beige,
    borderWidth: 1,
    borderColor: Colores.skyBlue,
  },
  itemTitularActivo: {
    backgroundColor: Colores.teal,
    borderColor: Colores.teal,
  },
  textoTitular: {
    color: Colores.navy,
    fontSize: 13,
    fontWeight: "600",
  },
  textoTitularActivo: {
    color: Colores.white,
  },
  acciones: {
    flexDirection: "row",
    gap: 8,
    marginTop: 8,
  },
  botonFlex: {
    flex: 1,
  },
});