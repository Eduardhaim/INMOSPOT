import React, { useContext } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { PropiedadesContext } from "../../Contextos/PropiedadesContext";
import { TipoPropiedad } from "../../Modelos/Propiedad";
import { Colores, EstilosGlobales } from "../../Tema";

const tipos: Array<TipoPropiedad | "todos"> = [
  "todos",
  "casa",
  "apartamento",
  "terreno",
  "local",
];

export const BarraFiltrosPropiedades = () => {
  const {
    filtros,
    setFiltros,
    buscarPropiedades,
    limpiarFiltros,
    cargando,
  } = useContext(PropiedadesContext);

  return (
    <View style={[EstilosGlobales.tarjeta, styles.contenedor]}>
      <Text style={EstilosGlobales.tituloSeccion}>Explorar propiedades</Text>

      <View style={styles.tipos}>
        {tipos.map((t) => (
          <TouchableOpacity
            key={t}
            style={[
              EstilosGlobales.chip,
              filtros.tipo === t && EstilosGlobales.chipActivo,
            ]}
            onPress={() => setFiltros({ ...filtros, tipo: t })}
          >
            <Text
              style={[
                EstilosGlobales.textoChip,
                filtros.tipo === t && EstilosGlobales.textoChipActivo,
              ]}
            >
              {t}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TextInput
        style={EstilosGlobales.input}
        placeholder="Zona (vacío = todas)"
        placeholderTextColor={Colores.textoSecundario}
        value={filtros.zona}
        onChangeText={(zona) => setFiltros({ ...filtros, zona })}
      />

      <View style={styles.fila}>
        <TextInput
          style={[EstilosGlobales.input, styles.mitad]}
          placeholder="Precio mín."
          placeholderTextColor={Colores.textoSecundario}
          keyboardType="numeric"
          value={filtros.precioMin}
          onChangeText={(precioMin) => setFiltros({ ...filtros, precioMin })}
        />
        <TextInput
          style={[EstilosGlobales.input, styles.mitad]}
          placeholder="Precio máx."
          placeholderTextColor={Colores.textoSecundario}
          keyboardType="numeric"
          value={filtros.precioMax}
          onChangeText={(precioMax) => setFiltros({ ...filtros, precioMax })}
        />
      </View>

      <View style={styles.fila}>
        <TouchableOpacity
          style={[EstilosGlobales.botonPrimario, styles.mitad]}
          onPress={buscarPropiedades}
          disabled={cargando}
        >
          <Text style={EstilosGlobales.textoBotonPrimario}>Buscar</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[EstilosGlobales.botonSuave, styles.mitad]}
          onPress={limpiarFiltros}
          disabled={cargando}
        >
          <Text style={EstilosGlobales.textoBotonSuave}>Limpiar</Text>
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
  tipos: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  fila: {
    flexDirection: "row",
    gap: 8,
  },
  mitad: {
    flex: 1,
  },
});