// Esta función recibe los datos del gasto y devuelve los errores encontrados.
export function validarGasto(gasto) {
  const errores = {};

  if (!gasto.descripcion || !gasto.descripcion.trim()) {
    errores.descripcion = 'La descripción es obligatoria.';
  }

  if (!gasto.categoria || !gasto.categoria.trim()) {
    errores.categoria = 'La categoría es obligatoria.';
  }

  const valor = Number(gasto.valor);

  if (
    gasto.valor === '' ||
    gasto.valor === null ||
    gasto.valor === undefined ||
    !Number.isFinite(valor) ||
    valor <= 0
  ) {
    errores.valor = 'El valor debe ser mayor que cero.';
  }

  return errores;
}