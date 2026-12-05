import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function Header() {
  return (
    <View style={styles.contenedor}>
      <Image
        source={require('../../assets/logoSenaNaranja.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <View style={styles.informacion}>
        <Text style={styles.titulo}>MiGasto</Text>
        <Text style={styles.subtitulo}>
          Control de gastos personales
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  logo: {
    width: 60,
    height: 60,
    marginRight: 13,
  },
  informacion: {
    flex: 1,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#172B4D',
  },
  subtitulo: {
    fontSize: 14,
    color: '#667085',
    marginTop: 2,
  },
});