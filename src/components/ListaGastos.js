import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
} from 'react-native';

export default function ListaGastos({ gastos, onEliminar }) {
  function formatoMoneda(valor) {
    return Number(valor).toLocaleString('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    });
  }

  function confirmarEliminacion(gasto) {
    Alert.alert(
      'Eliminar gasto',
      `¿Deseas eliminar "${gasto.descripcion || gasto.categoria}"?`,
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => onEliminar(gasto.id),
        },
      ]
    );
  }

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Mis gastos</Text>

      {gastos.length === 0 ? (
        <Text style={styles.vacio}>
          No hay gastos registrados.
        </Text>
      ) : (
        gastos.map((gasto) => (
          <View key={gasto.id} style={styles.tarjeta}>
            <View style={styles.informacion}>
              <Text style={styles.categoria}>
                {gasto.categoria}
              </Text>

              {!!gasto.descripcion && (
                <Text style={styles.descripcion}>
                  {gasto.descripcion}
                </Text>
              )}

              <Text style={styles.fecha}>
                {gasto.fecha}
              </Text>
            </View>

            <View style={styles.ladoDerecho}>
              <Text style={styles.valor}>
                {formatoMoneda(gasto.valor)}
              </Text>

              {!!onEliminar && (
                <Pressable
                  onPress={() => confirmarEliminacion(gasto)}
                  hitSlop={8}
                >
                  <Text style={styles.eliminar}>
                    Eliminar
                  </Text>
                </Pressable>
              )}
            </View>
          </View>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    marginBottom: 20,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#172B4D',
    marginBottom: 12,
  },
  tarjeta: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 1,
  },
  informacion: {
    flex: 1,
    paddingRight: 10,
  },
  categoria: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#172B4D',
  },
  descripcion: {
    fontSize: 13,
    color: '#475467',
    marginTop: 4,
  },
  fecha: {
    fontSize: 12,
    color: '#667085',
    marginTop: 5,
  },
  ladoDerecho: {
    alignItems: 'flex-end',
  },
  valor: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#245CC5',
  },
  eliminar: {
    color: '#D92D20',
    fontSize: 13,
    marginTop: 9,
    fontWeight: '600',
  },
  vacio: {
    color: '#667085',
    textAlign: 'center',
    padding: 20,
  },
});