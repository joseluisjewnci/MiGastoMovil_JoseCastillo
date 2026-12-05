import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Animated,
} from 'react-native';

export default function Loading() {
  const animacion = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animacionInfinita = Animated.loop(
      Animated.sequence([
        Animated.timing(animacion, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(animacion, {
          toValue: 0,
          duration: 700,
          useNativeDriver: true,
        }),
      ])
    );

    animacionInfinita.start();

    return () => animacionInfinita.stop();
  }, [animacion]);

  return (
    <View style={styles.contenedor}>
      <Animated.View
        style={{
          opacity: animacion.interpolate({
            inputRange: [0, 1],
            outputRange: [0.5, 1],
          }),
        }}
      >
        <Image
          source={require('../../assets/logoSenaNaranja.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </Animated.View>

      <Text style={styles.titulo}>MiGasto</Text>

      <Text style={styles.texto}>
        Preparando tu aplicación...
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#245CC5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 130,
    height: 130,
  },
  titulo: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 15,
  },
  texto: {
    color: '#FFFFFF',
    fontSize: 16,
    marginTop: 12,
  },
});