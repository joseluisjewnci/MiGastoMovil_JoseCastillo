
// #estudiar: Dirección de la API que se ejecuta en el computador.
const API_URL = 'http://192.168.1.7:3001/api';

// #estudiar: Función general para realizar solicitudes al servidor.
async function solicitarAPI(ruta, opciones = {}) {
  const respuesta = await fetch(`${API_URL}${ruta}`, {
    headers: {
      'Content-Type': 'application/json',
    },
    ...opciones,
  });

  const datos = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(
      datos.mensaje || 'No fue posible comunicarse con la API.'
    );
  }

  return datos;
}

// Consultar los gastos registrados.
export function obtenerGastos() {
  return solicitarAPI('/gastos');
}

// Registrar un gasto nuevo.
export function crearGasto(gasto) {
  return solicitarAPI('/gastos', {
    method: 'POST',
    body: JSON.stringify(gasto),
  });
}

// Eliminar un gasto por su identificador.
export function borrarGasto(id) {
  return solicitarAPI(`/gastos/${id}`, {
    method: 'DELETE',
  });
}

// Consultar las categorías disponibles.
export function obtenerCategorias() {
  return solicitarAPI('/categorias');
}

// Registrar una categoría nueva.
export function crearCategoria(nombre) {
  return solicitarAPI('/categorias', {
    method: 'POST',
    body: JSON.stringify({ nombre }),
  });
}
