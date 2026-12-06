const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PUERTO = 3001;
const RUTA_DATOS = path.join(__dirname, 'data.json');

app.use(cors());
app.use(express.json());

// #estudiar: Lee los datos guardados en el archivo JSON.
function leerDatos() {
  const contenido = fs.readFileSync(RUTA_DATOS, 'utf8');
  return JSON.parse(contenido);
}

// #estudiar: Guarda los cambios en data.json.
function guardarDatos(datos) {
  fs.writeFileSync(
    RUTA_DATOS,
    JSON.stringify(datos, null, 2),
    'utf8'
  );
}

// Verificar que la API funciona.
app.get('/api', (req, res) => {
  res.json({ mensaje: 'API de MiGasto funcionando' });
});

// Consultar gastos.
app.get('/api/gastos', (req, res) => {
  const datos = leerDatos();
  res.json(datos.gastos);
});

// Registrar un gasto.
app.post('/api/gastos', (req, res) => {
  const { categoria, descripcion, valor, fecha } = req.body;

  if (
    !categoria ||
    !descripcion ||
    !Number.isFinite(Number(valor)) ||
    Number(valor) <= 0
  ) {
    return res.status(400).json({
      mensaje: 'Los datos del gasto no son válidos.'
    });
  }

  const datos = leerDatos();

  const nuevoGasto = {
    id: Date.now().toString(),
    categoria: String(categoria).trim(),
    descripcion: String(descripcion).trim(),
    valor: Number(valor),
    fecha: fecha || new Date().toISOString().slice(0, 10)
  };

  datos.gastos.unshift(nuevoGasto);
  guardarDatos(datos);

  res.status(201).json(nuevoGasto);
});

// Eliminar un gasto.
app.delete('/api/gastos/:id', (req, res) => {
  const datos = leerDatos();

  const cantidadInicial = datos.gastos.length;

  datos.gastos = datos.gastos.filter(
    (gasto) => gasto.id !== req.params.id
  );

  if (datos.gastos.length === cantidadInicial) {
    return res.status(404).json({
      mensaje: 'No se encontró el gasto.'
    });
  }

  guardarDatos(datos);

  res.json({
    mensaje: 'Gasto eliminado correctamente.'
  });
});

// Consultar categorías.
app.get('/api/categorias', (req, res) => {
  const datos = leerDatos();
  res.json(datos.categorias);
});

// Registrar una categoría evitando duplicados.
app.post('/api/categorias', (req, res) => {
  const nombre = String(req.body.nombre || '').trim();

  if (!nombre) {
    return res.status(400).json({
      mensaje: 'El nombre de la categoría es obligatorio.'
    });
  }

  const datos = leerDatos();

  const existente = datos.categorias.find(
    (categoria) =>
      categoria.toLowerCase() === nombre.toLowerCase()
  );

  if (existente) {
    return res.status(409).json({
      mensaje: `La categoría "${existente}" ya existe.`
    });
  }

  const categoriaNueva =
    nombre.charAt(0).toUpperCase() + nombre.slice(1);

  datos.categorias.push(categoriaNueva);
  guardarDatos(datos);

  res.status(201).json(categoriaNueva);
});

app.listen(PUERTO, '0.0.0.0', () => {
  console.log(
    `API de MiGasto disponible en http://localhost:${PUERTO}`
  );
});