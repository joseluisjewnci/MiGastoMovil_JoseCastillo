# MiGastoMovil

## Instalación

1. Instala Node.js LTS.
2. Abre una terminal dentro de la carpeta principal del proyecto.
3. Ejecuta:

   ```bash
   npm install
   ```

4. Entra a la carpeta de la API:

   ```bash
   cd api
   ```

5. Instala las dependencias:

   ```bash
   npm install
   ```

6. Inicia el servidor:

   ```bash
   npm run dev
   ```

7. Deja esa terminal abierta. Abre otra terminal en la carpeta principal y ejecuta:

   ```bash
   npx expo start
   ```

8. Escanea el código QR con Expo Go para abrir la aplicación en el celular.

## Configuración de la API

Para utilizar la aplicación desde un celular:

1. Conecta el computador y el celular a la misma red Wi-Fi.
2. Ejecuta `ipconfig` en una terminal de Windows.
3. Busca la dirección IPv4 del adaptador Wi-Fi.
4. Abre `src/services/gastosService.js`.
5. Actualiza la dirección de la API:

   ```javascript
   const API_URL = 'http://TU-IP:3001/api';
   ```

   Reemplaza `TU-IP` por la dirección IPv4 de tu computador.

**Importante:** si cambia la dirección IP, debes actualizarla en el archivo. Mantén la API encendida mientras utilizas la aplicación.

## Contenido

- Registro de gastos con categoría, descripción y valor.
- Categorías predeterminadas y categorías personalizadas.
- Validación de campos.
- Detección de categorías duplicadas.
- Alertas cuando una categoría ya existe.
- Resumen del total y cantidad de gastos.
- Lista de gastos y opción para eliminar.
- Pantalla de carga animada.
- Conexión con una API para consultar, registrar y eliminar información.
- Almacenamiento de datos mediante un archivo JSON.

## Tecnologías

- React Native.
- Expo.
- JavaScript.
- Node.js.
- Express.
- JSON.