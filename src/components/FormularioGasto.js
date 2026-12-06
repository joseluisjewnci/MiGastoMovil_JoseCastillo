
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Modal,
  FlatList,
  Keyboard,
  Alert,
} from 'react-native';

import { validarGasto } from '../utils/validaciones';

export default function FormularioGasto({
  onAgregar,
  categorias = [],
  onAgregarCategoria,
}) {
  const [categoria, setCategoria] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [valor, setValor] = useState('');
  const [errores, setErrores] = useState({});
  const [modalVisible, setModalVisible] = useState(false);
  const [nuevaCategoria, setNuevaCategoria] = useState('');

  // #estudiar: Evita mostrar categorías repetidas en el selector.
  const opciones = [...new Set(categorias)];

  // Seleccionar una categoría existente.
  function seleccionarCategoria(item) {
    setCategoria(item);

    setErrores((actuales) => ({
      ...actuales,
      categoria: '',
    }));

    setModalVisible(false);
  }

  // #estudiar: Registra una categoría personalizada mediante la API.
  async function agregarCategoriaPersonalizada() {
    const nombre = nuevaCategoria.trim();

    if (!nombre) {
      Alert.alert(
        'Categoría vacía',
        'Escribe el nombre de la categoría.'
      );
      return;
    }

    // #estudiar: Compara sin distinguir mayúsculas y minúsculas.
    const existente = opciones.find(
      (item) => item.toLowerCase() === nombre.toLowerCase()
    );

    if (existente) {
      Alert.alert(
        'Categoría duplicada',
        `La categoría "${existente}" ya está registrada.`
      );
      return;
    }

    try {
      const categoriaGuardada = await onAgregarCategoria(nombre);

      seleccionarCategoria(categoriaGuardada);
      setNuevaCategoria('');
    } catch (error) {
      Alert.alert(
        'No se pudo crear la categoría',
        error.message
      );
    }
  }

  // #estudiar: Valida y envía el gasto a la API.
  async function registrarGasto() {
    const nuevoGasto = {
      categoria,
      descripcion,
      valor,
    };

    const resultado = validarGasto(nuevoGasto);

    setErrores(resultado);

    if (Object.keys(resultado).length > 0) {
      return;
    }

    const guardado = await onAgregar({
      categoria: categoria.trim(),
      descripcion: descripcion.trim(),
      valor: Number(valor),
      fecha: new Date().toISOString().slice(0, 10),
    });

    // #estudiar: Solo limpia los campos si la API guardó el gasto.
    if (guardado) {
      setCategoria('');
      setDescripcion('');
      setValor('');
      setErrores({});

      Keyboard.dismiss();
    }
  }

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>
        Registrar nuevo gasto
      </Text>

      <Text style={styles.etiqueta}>Categoría</Text>

      <Pressable
        style={styles.selector}
        onPress={() => setModalVisible(true)}
      >
        <Text style={categoria ? styles.seleccion : styles.placeholder}>
          {categoria || 'Selecciona una categoría'}
        </Text>

        <Text style={styles.flecha}>⌄</Text>
      </Pressable>

      {errores.categoria ? (
        <Text style={styles.error}>{errores.categoria}</Text>
      ) : null}

      <Text style={styles.etiqueta}>Descripción</Text>

      <TextInput
        style={styles.input}
        placeholder="Ejemplo: Mercado de la semana"
        value={descripcion}
        onChangeText={setDescripcion}
        maxLength={80}
      />

      {errores.descripcion ? (
        <Text style={styles.error}>{errores.descripcion}</Text>
      ) : null}

      <Text style={styles.etiqueta}>Valor del gasto (COP)</Text>

      <TextInput
        style={styles.input}
        placeholder="Ejemplo: 50000"
        value={valor}
        onChangeText={setValor}
        keyboardType="numeric"
      />

      {errores.valor ? (
        <Text style={styles.error}>{errores.valor}</Text>
      ) : null}

      <Pressable
        style={styles.boton}
        onPress={registrarGasto}
      >
        <Text style={styles.textoBoton}>
          Registrar gasto
        </Text>
      </Pressable>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.fondoModal}>
          <View style={styles.contenidoModal}>
            <Text style={styles.tituloModal}>
              Seleccionar categoría
            </Text>

            <FlatList
              data={opciones}
              keyExtractor={(item) => item}
              keyboardShouldPersistTaps="handled"
              renderItem={({ item }) => (
                <Pressable
                  style={styles.opcion}
                  onPress={() => seleccionarCategoria(item)}
                >
                  <Text style={styles.textoOpcion}>
                    {item}
                  </Text>
                </Pressable>
              )}
            />

            <Text style={styles.etiqueta}>
              Crear una categoría
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Nombre de la nueva categoría"
              value={nuevaCategoria}
              onChangeText={setNuevaCategoria}
            />

            <Pressable
              style={styles.boton}
              onPress={agregarCategoriaPersonalizada}
            >
              <Text style={styles.textoBoton}>
                Agregar categoría
              </Text>
            </Pressable>

            <Pressable
              onPress={() => setModalVisible(false)}
              style={styles.cancelar}
            >
              <Text style={styles.textoCancelar}>
                Cerrar
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 14,
    marginBottom: 22,
    elevation: 2,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#172B4D',
  },
  etiqueta: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#344054',
    marginBottom: 7,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D0D5DD',
    borderRadius: 9,
    padding: 12,
    fontSize: 16,
    color: '#172B4D',
  },
  selector: {
    borderWidth: 1,
    borderColor: '#D0D5DD',
    borderRadius: 9,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  placeholder: {
    color: '#98A2B3',
    fontSize: 16,
  },
  seleccion: {
    color: '#172B4D',
    fontSize: 16,
  },
  flecha: {
    fontSize: 20,
    color: '#667085',
  },
  error: {
    color: '#D92D20',
    marginTop: 5,
    fontSize: 13,
  },
  boton: {
    backgroundColor: '#245CC5',
    padding: 14,
    borderRadius: 9,
    marginTop: 18,
    alignItems: 'center',
  },
  textoBoton: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  fondoModal: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 20,
  },
  contenidoModal: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    maxHeight: '85%',
  },
  tituloModal: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#172B4D',
    marginBottom: 12,
  },
  opcion: {
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#EAECF0',
  },
  textoOpcion: {
    fontSize: 16,
    color: '#344054',
  },
  cancelar: {
    alignItems: 'center',
    padding: 12,
    marginTop: 5,
  },
  textoCancelar: {
    color: '#667085',
    fontWeight: 'bold',
  },
});
