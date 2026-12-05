
import React, { useEffect, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet } from 'react-native';

import Header from './src/components/Header';
import FormularioGasto from './src/components/FormularioGasto';
import ListaGastos from './src/components/ListaGastos';
import ResumenGastos from './src/components/ResumenGastos';
import Loading from './src/Carga/Loading';

export default function App() {
  const [gastos, setGastos] = useState([]);
  const [cargando, setCargando] = useState(true);

  // Simula el tiempo inicial de preparación de la aplicación.
  useEffect(() => {
    const tiempo = setTimeout(() => setCargando(false), 3000);
    return () => clearTimeout(tiempo);
  }, []);

  // Crea un ID único y agrega el gasto al inicio de la lista.
  function agregarGasto(nuevoGasto) {
    const gastoCompleto = {
      ...nuevoGasto,
      id: Date.now().toString(),
    };

    setGastos((anteriores) => [gastoCompleto, ...anteriores]);
  }

  // Conserva los gastos cuyo ID sea diferente al seleccionado.
  function eliminarGasto(id) {
    setGastos((anteriores) =>
      anteriores.filter((gasto) => gasto.id !== id)
    );
  }

  // Evita mostrar la aplicación mientras aparece la carga inicial.
  if (cargando) {
    return <Loading />;
  }

  const categoriasRegistradas = [
    ...new Set(gastos.map((gasto) => gasto.categoria)),
  ];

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
          categorias={categoriasRegistradas}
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
