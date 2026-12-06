
import React, { useEffect, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Alert } from 'react-native';

import Header from './src/components/Header';
import FormularioGasto from './src/components/FormularioGasto';
import ListaGastos from './src/components/ListaGastos';
import ResumenGastos from './src/components/ResumenGastos';
import Loading from './src/Carga/Loading';

import {
  obtenerGastos,
  crearGasto,
  borrarGasto,
  obtenerCategorias,
  crearCategoria,
} from './src/services/gastosService';

export default function App() {
  const [gastos, setGastos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);

  // #estudiar: Consulta los datos de la API cuando inicia la aplicación.
  useEffect(() => {
    async function cargarInformacion() {
      try {
        const [gastosAPI, categoriasAPI] = await Promise.all([
          obtenerGastos(),
          obtenerCategorias(),
          new Promise((resolve) => setTimeout(resolve, 3000)),
        ]);

        setGastos(gastosAPI);
        setCategorias(categoriasAPI);
      } catch (error) {
        Alert.alert(
          'No se pudo conectar con la API',
          `${error.message}\n\nVerifica que el servidor esté iniciado y que la dirección IP sea correcta.`
        );
      } finally {
        setCargando(false);
      }
    }

    cargarInformacion();
  }, []);

  // #estudiar: Envía un gasto a la API y actualiza la lista.
  async function agregarGasto(nuevoGasto) {
    try {
      const gastoGuardado = await crearGasto(nuevoGasto);

      setGastos((anteriores) => [gastoGuardado, ...anteriores]);

      return true;
    } catch (error) {
      Alert.alert('Error al guardar', error.message);
      return false;
    }
  }

  // #estudiar: Elimina el gasto de la API y después de la lista.
  async function eliminarGasto(id) {
    try {
      await borrarGasto(id);

      setGastos((anteriores) =>
        anteriores.filter((gasto) => gasto.id !== id)
      );
    } catch (error) {
      Alert.alert('Error al eliminar', error.message);
    }
  }

  // #estudiar: Guarda una categoría nueva y actualiza las opciones.
  async function agregarCategoria(nombre) {
    const categoriaGuardada = await crearCategoria(nombre);

    setCategorias((anteriores) => [...anteriores, categoriaGuardada]);

    return categoriaGuardada;
  }

  if (cargando) {
    return <Loading />;
  }

  return (
    <SafeAreaView style={styles.contenedor}>
      <ScrollView
        contentContainerStyle={styles.contenido}
        keyboardShouldPersistTaps="handled"
      >
        <Header />

        <ResumenGastos gastos={gastos} />

        <FormularioGasto
          onAgregar={agregarGasto}
          categorias={categorias}
          onAgregarCategoria={agregarCategoria}
        />

        <ListaGastos
          gastos={gastos}
          onEliminar={eliminarGasto}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#F3F6FB',
  },
  contenido: {
    padding: 20,
    paddingTop: 28,
    paddingBottom: 40,
  },
});
