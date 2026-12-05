import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

// Componente reutilizable para mostrar una categoría seleccionada.
export default function SelCategoria({ categoria, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={styles.selector}
    >
      <Text style={categoria ? styles.texto : styles.placeholder}>
        {categoria || 'Selecciona una categoría'}
      </Text>

      <Text style={styles.flecha}>⌄</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  selector: {
    borderWidth: 1,
    borderColor: '#D0D5DD',
    borderRadius: 9,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  texto: {
    color: '#172B4D',
    fontSize: 16,
  },
  placeholder: {
    color: '#98A2B3',
    fontSize: 16,
  },
  flecha: {
    color: '#667085',
    fontSize: 20,
  },
});